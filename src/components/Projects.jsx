import { SiGithub } from 'react-icons/si';
import { CONTACT, PROJECTS } from '../data/portfolio';
import './Projects.css';

function Projects() {
  return (
    <section id="projects" className="section-block projects">
      <div className="section-header">
        <div>
          <span className="section-eyebrow">Selected Work</span>
          <h2 className="section-title">Projects</h2>
        </div>
        <a
          href={CONTACT.github}
          target="_blank"
          rel="noopener noreferrer"
          className="projects-github-link"
        >
          <SiGithub className="btn-icon" aria-hidden="true" />
          <span>More on GitHub</span>
          <span className="btn-arrow" aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="projects-grid">
        {PROJECTS.map((project) => {
          const isExternal = Boolean(project.repoUrl);
          return (
            <article key={project.id} className="project-card">
              <div className="project-card-top">
                <span
                  className={`project-kind ${
                    project.kind.startsWith('GitHub') ? 'project-kind--oss' : ''
                  }`}
                >
                  {project.kind}
                </span>
                {isExternal && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-repo-link"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <SiGithub className="btn-icon-sm" aria-hidden="true" />
                    <span>View repo</span>
                    <span className="btn-arrow" aria-hidden="true">↗</span>
                  </a>
                )}
              </div>

              <h3 className="project-title">{project.title}</h3>

              <p className="project-summary">{project.summary}</p>

              <ul className="project-stack" aria-label="Technologies used">
                {project.stack.map((tech) => (
                  <li key={tech} className="project-tag">
                    {tech}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Projects;

