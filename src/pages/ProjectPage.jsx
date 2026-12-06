import { ArrowLeft } from 'lucide-react';
import Container from '../components/layout/Container.jsx';
import CaseStudySection from '../components/projects/CaseStudySection.jsx';
import CaseStudyMetrics from '../components/projects/CaseStudyMetrics.jsx';
import ProjectLinks from '../components/projects/ProjectLinks.jsx';
import ProjectStatus from '../components/projects/ProjectStatus.jsx';
import ExternalLink from '../components/ui/ExternalLink.jsx';
import { projects } from '../content/projects.js';
import { resumeUrl } from '../content/profile.js';
import { contentText, isCaseStudyId, resolveEvidence, uniqueItems } from '../utils/caseStudy.js';
import { isWebUrl } from '../utils/links.js';
import { projectHref } from '../utils/routes.js';
import { analytics } from '../analytics/index.js';

export default function ProjectPage({ project }) {
  const caseStudy = project.caseStudy ?? {};
  const resources = uniqueItems(caseStudy.resources, resource => {
    if (!isCaseStudyId(resource?.id) || !contentText(resource.label) || !isWebUrl(resource.url)) return false;
    const url = new URL(resource.url);
    return !url.username && !url.password;
  });
  const sections = Array.isArray(caseStudy.sections) ? caseStudy.sections : [];
  const sectionIds = new Set();
  const summary = contentText(caseStudy.executiveSummary);
  const hasNewSummary = summary && summary.replace(/\s+/g, ' ') !== contentText(project.summary).replace(/\s+/g, ' ');
  const relatedSlugs = new Set(Array.isArray(caseStudy.relatedProjects) ? caseStudy.relatedProjects : []);
  const relatedProjects = projects.filter(candidate => relatedSlugs.has(candidate.slug)
    && candidate.slug !== project.slug && candidate.listed !== false
    && candidate.category !== 'Archive' && candidate.status !== 'Status unconfirmed');
  const hasNextSteps = projects.some(candidate => candidate.slug === project.slug
    && candidate.listed !== false && candidate.category !== 'Archive'
    && candidate.status !== 'Status unconfirmed');

  return (
    <article className="site-section detail-page">
      <Container width="content">
        <a href="#projects" className="back-link" onClick={() => analytics.track('navigation_click', { destination: 'projects', link_location: 'project_detail' })}>
          <ArrowLeft size={16} aria-hidden="true" /> Back to projects
        </a>
        <header className="detail-header">
          <div className="detail-meta">
            <p className="project-category">{project.category}</p>
            <ProjectStatus status={project.status} />
          </div>
          <h1 tabIndex={-1}>{project.title}</h1>
          <p className="detail-summary">{project.summary}</p>
          <div className="detail-actions">
            <ProjectLinks project={project} />
          </div>
        </header>
        {hasNewSummary && <CaseStudySection section={{ title: 'Executive summary', body: summary }} />}
        <CaseStudySection section={{ title: 'Scope', body: caseStudy.scope }} />
        <CaseStudyMetrics metrics={caseStudy.metrics} resources={resources} />
        {project.stack.length > 0 && (
          <section className="detail-section">
            <h2>Technology</h2>
            <ul aria-label="Technology stack" className="technology-list">
              {project.stack.map(tag => <li key={tag}>{tag}</li>)}
            </ul>
          </section>
        )}
        {sections.map((section, index) => {
          const id = isCaseStudyId(section?.id) && !sectionIds.has(section.id) ? section.id : null;
          if (id) sectionIds.add(id);
          return <CaseStudySection key={index} section={section}
            sectionId={id ? `case-study-${project.slug}-${id}` : undefined}
            evidence={resolveEvidence(section?.evidenceIds, resources)} />;
        })}
        {resources.length > 0 && (
          <section className="detail-section">
            <h2>Resources</h2>
            <ul className="case-study-resources">
              {resources.map(resource => (
                <li key={resource.id}><ExternalLink href={resource.url}>{resource.label}</ExternalLink></li>
              ))}
            </ul>
          </section>
        )}
        {relatedProjects.length > 0 && (
          <section className="detail-section">
            <h2>Related projects</h2>
            <ul className="case-study-related">
              {relatedProjects.map(related => (
                <li key={related.id}>
                  <a href={projectHref(related)} onClick={() => analytics.track('navigation_click', {
                    destination: `projects/${related.slug}`, link_location: 'project_detail',
                  })}>{related.title}</a>
                </li>
              ))}
            </ul>
          </section>
        )}
        {hasNextSteps && (
          <section className="detail-section case-study-next">
            <h2>Let’s connect</h2>
            <div className="case-study-actions">
              <a href="#contact" className="btn-primary" onClick={() => analytics.track('navigation_click', {
                destination: 'contact', link_location: 'project_detail',
              })}>Get in touch</a>
              <ExternalLink href={resumeUrl} className="btn-secondary" onClick={() => analytics.track('resume_view', {
                resume_type: 'pdf', link_location: 'project_detail',
              })}>View Résumé (PDF)</ExternalLink>
            </div>
          </section>
        )}
      </Container>
    </article>
  );
}
