import { ROLES, TOOLS } from '../data/portfolio';
import './Background.css';

function Background() {
  return (
    <section id="background" className="section-block background">
      <div className="section-header">
        <div>
          <span className="section-eyebrow">Experience & Tools</span>
          <h2 className="section-title">Background</h2>
        </div>
      </div>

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

        <div className="tools-block">
          <span className="tools-label">Core tools</span>
          <ul className="tools-list" aria-label="Core tools">
            {TOOLS.map((tool) => (
              <li key={tool} className="tool-pill">
                {tool}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Background;

