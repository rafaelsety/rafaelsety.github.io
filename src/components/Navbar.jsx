import { SITE } from '../data/portfolio';
import './Navbar.css';

function Navbar() {
  return (
    <header className="navbar">
      <a href="#top" className="navbar-brand">
        {SITE.name}
      </a>
      <nav className="navbar-links" aria-label="Primary">
        {SITE.nav.map((item) => (
          <a key={item.href} href={item.href} className="navbar-link">
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

export default Navbar;
