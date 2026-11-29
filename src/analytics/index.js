import { createAnalytics } from './controller.js';
import { projects } from '../content/projects.js';
import { certifications } from '../content/certifications.js';
import { homeSections, siteMetadata } from '../content/site.js';

// One controller for the document lifetime, including React StrictMode remounts.
export const analytics = createAnalytics({
  win: typeof window === 'undefined' ? undefined : window,
  production: import.meta.env.PROD,
  projects,
  certifications,
  sections: homeSections.map(section => section.id),
  title: siteMetadata.title,
});

export function trackSocial(name, location) {
  if (name === 'GitHub') analytics.track('github_click', { project_id: 'profile', link_location: location });
  if (name === 'LinkedIn') analytics.track('linkedin_click', { link_location: location });
}
