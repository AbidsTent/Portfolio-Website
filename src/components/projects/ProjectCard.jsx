import Reveal from '../ui/Reveal.jsx';
import AssetImage from '../ui/AssetImage.jsx';
import ProjectLinks from './ProjectLinks.jsx';
import { projectHref } from '../../utils/routes.js';
import { analytics } from '../../analytics/index.js';

export default function ProjectCard({ project, index = 0, prominent = false }) {
  const cover = project.cover ?? (prominent
    ? project.caseStudy?.sections?.find(section => section.media)?.media
    : undefined);
  const cardClass = prominent ? 'project-card--featured' : 'project-card--compact';
  const leadClass = prominent && index === 0 ? ' project-card--lead' : '';
  const textPreview = cover?.diagram && cover.width / cover.height > 3;

  return (
    <Reveal as="article" delay={(index % 3) * 0.05} className={`project-card ${cardClass}${leadClass}`}>
      <div className="project-card-body">
        <div className="project-card-copy">
          <div className="project-card-meta">
            {prominent && <span className="project-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>}
            <p className="project-category">{project.category}</p>
          </div>
          <h3><a href={projectHref(project)} onClick={() => analytics.track('navigation_click', { destination: `projects/${project.slug}`, link_location: 'project_card' })}>{project.title}</a></h3>
          <p className="project-summary">{project.cardSummary ?? project.summary}</p>
          <ul aria-label={`${project.title} technology stack`} className="technology-list">
            {project.stack.slice(0, 3).map(tag => <li key={tag}>{tag}</li>)}
          </ul>
        </div>
        <div className="project-card-footer">
          <ProjectLinks project={project} includeOverview />
        </div>
      </div>
      {cover && (
        <figure className={`project-cover${textPreview ? ' project-cover--reference' : ''}`}>
          {cover.diagram && <p className="project-preview-label">{textPreview ? 'Architecture reference' : 'Architecture preview'}</p>}
          {!textPreview && <div className="project-cover-frame" style={{ '--project-media-ratio': `${cover.width} / ${cover.height}` }}>
            <AssetImage
              src={cover.src}
              alt={cover.alt}
              width={cover.width}
              height={cover.height}
              className="project-cover-image"
            />
          </div>}
          {cover.caption && <figcaption>{cover.caption}</figcaption>}
          {cover.diagram && <p className="project-preview-note">Full diagram and readable labels in the case study.</p>}
        </figure>
      )}
    </Reveal>
  );
}
