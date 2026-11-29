import ProjectFigure from './ProjectFigure.jsx';
import ExternalLink from '../ui/ExternalLink.jsx';
import { contentText } from '../../utils/caseStudy.js';

export function EvidenceLinks({ resources }) {
  if (!resources.length) return null;
  return (
    <ul className="case-study-evidence" aria-label="Evidence sources">
      {resources.map(resource => (
        <li key={resource.id}><ExternalLink href={resource.url}>{resource.label}</ExternalLink></li>
      ))}
    </ul>
  );
}

export default function CaseStudySection({ section, evidence = [], sectionId }) {
  const title = contentText(section?.title);
  const body = contentText(section?.body);
  const bullets = (Array.isArray(section?.bullets) ? section.bullets : []).map(contentText).filter(Boolean);
  if (!title || (!body && !bullets.length && !section?.media)) return null;

  return (
    <section id={sectionId} className="detail-section section-copy">
      <h2>{title}</h2>
      {body && <p>{body}</p>}
      {bullets.length > 0 && (
        <ul className="case-study-bullets">
          {bullets.map((bullet, index) => <li key={index}>{bullet}</li>)}
        </ul>
      )}
      {section.media && <ProjectFigure media={section.media} />}
      <EvidenceLinks resources={evidence} />
    </section>
  );
}
