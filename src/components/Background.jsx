import {
  SiBun,
  SiCodeigniter,
  SiDocker,
  SiExpress,
  SiGit,
  SiGithubactions,
  SiGitlab,
  SiGnubash,
  SiGooglecloud,
  SiGrafana,
  SiLaravel,
  SiLinux,
  SiMysql,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiPhp,
  SiPm2,
  SiPostgresql,
  SiPython,
  SiSocketdotio,
  SiTraefikproxy,
} from 'react-icons/si';
import { FiDatabase, FiServer } from 'react-icons/fi';
import { BACKGROUND_SUMMARY, ROLES, TOOL_GROUPS } from '../data/portfolio';
import './Background.css';

const TOOL_ICONS = {
  docker: SiDocker,
  linux: SiLinux,
  nginx: SiNginx,
  traefik: SiTraefikproxy,
  haproxy: FiServer,
  pm2: SiPm2,
  bash: SiGnubash,
  gcp: SiGooglecloud,
  'github-actions': SiGithubactions,
  gitlab: SiGitlab,
  grafana: SiGrafana,
  git: SiGit,
  nodejs: SiNodedotjs,
  bun: SiBun,
  express: SiExpress,
  nextjs: SiNextdotjs,
  php: SiPhp,
  laravel: SiLaravel,
  codeigniter: SiCodeigniter,
  python: SiPython,
  postgresql: SiPostgresql,
  mysql: SiMysql,
  patroni: FiDatabase,
  websocket: SiSocketdotio,
};

function Background() {
  return (
    <section id="background" className="section-block background">
      <div className="section-header">
        <div>
          <span className="section-eyebrow">Experience & Tools</span>
          <h2 className="section-title">Background</h2>
        </div>
      </div>

      <p className="background-summary">{BACKGROUND_SUMMARY}</p>

      <div className="background-layout">
        <ol className="roles-list">
          {ROLES.map((item) => (
            <li key={`${item.org}-${item.period}`} className="role-row">
              <div className="role-main">
                <span className="role-org">{item.org}</span>
                <span className="role-title">{item.role}</span>
              </div>
              <span className="role-period">{item.period}</span>
            </li>
          ))}
        </ol>

        <div id="tools" className="tools-section">
          <div className="tools-header">
            <span className="section-eyebrow">Toolbox</span>
            <h3 className="tools-heading">Core tools & stack</h3>
          </div>

          <div className="tools-grid">
            {TOOL_GROUPS.map((group) => (
              <div key={group.id} className="tool-group-card">
                <span className="tool-group-title">{group.category}</span>
                <ul className="tools-list" aria-label={group.category}>
                  {group.items.map((tool) => {
                    const Icon = TOOL_ICONS[tool.id];
                    return (
                      <li key={tool.id} className="tool-chip">
                        {Icon && (
                          <Icon className="tool-chip-icon" aria-hidden="true" />
                        )}
                        <span>{tool.name}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Background;
