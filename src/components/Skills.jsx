import { skillGroups, skillQualifications, skillEvidence } from '../content/skills.js';
import { projects } from '../content/projects.js';
import { projectHref } from '../utils/routes.js';
import Container from './layout/Container.jsx';

export default function Skills() {
  return (
    <section id="skills" tabIndex={-1} className="site-section skills-section">
      <Container>
        <h2 className="section-heading">Skills &amp; technologies</h2>
        <p className="section-intro">Underlined skills link to project evidence.</p>
        <div className="skills-grid">
          {skillGroups.map(({ name, skills }) => (
            <div key={name} className="skill-category">
              <h3>{name}</h3>
              <ul className="technology-list">
                {skills.map(skill => {
                  const qualification = skillQualifications[skill];
                  const project = projects.find(candidate => candidate.slug === skillEvidence[skill]
                    && candidate.listed !== false && candidate.category !== 'Archive'
                    && candidate.status !== 'Status unconfirmed');
                  return (
                    <li key={skill}>
                      {project ? (
                        <a className="skill-evidence-link" href={projectHref(project)}
                          aria-label={`${skill}: project evidence in ${project.title}`}>{skill}</a>
                      ) : skill}
                      {qualification && (
                        <span className="skill-qualification">{qualification}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
