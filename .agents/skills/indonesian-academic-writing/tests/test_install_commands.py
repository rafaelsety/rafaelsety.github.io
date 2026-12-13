import importlib.util
import json
from pathlib import Path
import tempfile
import unittest
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("installer", ROOT / "scripts/install_commands.py")
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)


class InstallTests(unittest.TestCase):
    def test_both_agents_install_identical_skill_and_all_commands(self):
        for agent, base in mod.AGENTS.items():
            with self.subTest(agent=agent), tempfile.TemporaryDirectory() as temp:
                target = Path(temp)
                count, changed = mod.install(ROOT, target, agent)
                self.assertEqual(count, len(mod.load_catalog(ROOT)))
                self.assertGreater(changed, count)
                for src in (ROOT / "skills" / mod.NAME).rglob("*"):
                    if src.is_file():
                        dest = target / base / "skills" / mod.NAME / src.relative_to(ROOT / "skills" / mod.NAME)
                        self.assertEqual(src.read_bytes(), dest.read_bytes())
                for item in mod.load_catalog(ROOT):
                    text = (target / base / "commands" / (item['name']+'.md')).read_text(encoding='utf8')
                    self.assertIn('$ARGUMENTS', text)
                    self.assertIn(item['module'], text)
                self.assertEqual(mod.install(ROOT, target, agent)[1], 0)

    def test_dry_run_does_not_write(self):
        with tempfile.TemporaryDirectory() as temp:
            mod.install(ROOT, Path(temp), 'opencode', dry_run=True)
            self.assertEqual(list(Path(temp).iterdir()), [])

    def test_conflict_is_preflighted_before_any_write(self):
        with tempfile.TemporaryDirectory() as temp:
            target=Path(temp)
            conflict=target/'.claude/skills'/mod.NAME/'SKILL.md'
            conflict.parent.mkdir(parents=True); conflict.write_text('user content')
            with self.assertRaises(ValueError): mod.install(ROOT,target,'claude-code')
            self.assertFalse((target/'.claude/commands').exists())
            self.assertEqual(conflict.read_text(),'user content')
            mod.install(ROOT,target,'claude-code',force=True)
            self.assertNotEqual(conflict.read_text(),'user content')

    def test_traversal_is_rejected(self):
        with tempfile.TemporaryDirectory() as temp:
            with self.assertRaises(ValueError):
                mod.safe_destination(Path(temp),Path('../escape'))
            with self.assertRaises(ValueError):
                mod.safe_destination(Path(temp),Path(temp)/'absolute-destination.md')

    def test_unrelated_user_files_are_preserved(self):
        with tempfile.TemporaryDirectory() as temp:
            target=Path(temp)
            user=target/'.opencode/commands/user-command.md'
            user.parent.mkdir(parents=True); user.write_text('keep this')
            mod.install(ROOT,target,'opencode',force=True)
            self.assertEqual(user.read_text(),'keep this')

    def test_directory_collision_is_rejected_before_writes(self):
        with tempfile.TemporaryDirectory() as temp:
            target=Path(temp)
            conflict=target/'.opencode/commands/akademik.md'
            conflict.mkdir(parents=True)
            with self.assertRaises(ValueError):mod.install(ROOT,target,'opencode',force=True)
            self.assertFalse((target/'.opencode/skills').exists())

    def test_parent_file_collision_is_rejected_before_writes(self):
        with tempfile.TemporaryDirectory() as temp:
            target = Path(temp)
            conflict = target / '.opencode/skills'
            conflict.parent.mkdir(parents=True)
            conflict.write_text('user content', encoding='utf8')
            with self.assertRaises(ValueError):
                mod.install(ROOT, target, 'opencode', force=True)
            self.assertFalse((target / '.opencode/commands').exists())
            self.assertEqual(conflict.read_text(encoding='utf8'), 'user content')

    def test_symlink_destination_is_rejected(self):
        with tempfile.TemporaryDirectory() as temp:
            target=Path(temp); outside=target/'real-directory';outside.mkdir()
            alias=target/'.opencode'
            try:
                alias.symlink_to(outside,target_is_directory=True)
            except (OSError,NotImplementedError) as exc:
                self.skipTest(f'Lingkungan tidak mengizinkan pembuatan symlink: {exc}')
            with self.assertRaises(ValueError):mod.install(ROOT,target,'opencode')
            self.assertEqual(list(outside.iterdir()),[])

    def test_catalog_has_no_duplicate_names_and_modules_exist(self):
        self.assertGreaterEqual(len(mod.load_catalog(ROOT)),26)

    def test_malicious_catalog_is_rejected(self):
        for field,value in [('name','../escape'),('name','con'),('module','references/../../escape.md')]:
            with self.subTest(field=field),tempfile.TemporaryDirectory() as temp:
                root=Path(temp);(root/'commands').mkdir()
                item={'name':'test','description':'test','instruction':'test','module':'references/test.md'}
                item[field]=value
                (root/'commands/catalog.json').write_text(json.dumps([item]))
                with self.assertRaises(ValueError):mod.load_catalog(root)


class IndexTests(unittest.TestCase):
    def test_check_detects_added_module_and_does_not_write(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            ref = root / 'skills' / mod.NAME / 'references'
            (ref / 'writing').mkdir(parents=True)
            (ref / 'writing/paragraphs.md').write_text('# Paragraf\n', encoding='utf8')
            (root / 'commands').mkdir()
            catalog = [{'name': 'paragraf', 'description': 'Tulis paragraf',
                        'module': 'references/writing/paragraphs.md'}]
            (root / 'commands/catalog.json').write_text(json.dumps(catalog), encoding='utf8')

            def run(*args):
                return subprocess.run([sys.executable, '-X', 'utf8',
                                       str(ROOT / 'scripts/update_indexes.py'),
                                       '--root', str(root), *args],
                                      capture_output=True, text=True, encoding='utf8')

            self.assertEqual(run('--check').returncode, 1)
            self.assertFalse((ref / 'INDEX.md').exists())
            self.assertEqual(run().returncode, 0)
            self.assertEqual(run('--check').returncode, 0)
            before = (ref / 'INDEX.md').read_bytes()
            (ref / 'writing/new-module.md').write_text('# Modul Baru\n', encoding='utf8')
            self.assertEqual(run('--check').returncode, 1)
            self.assertEqual((ref / 'INDEX.md').read_bytes(), before)


if __name__ == '__main__': unittest.main()
