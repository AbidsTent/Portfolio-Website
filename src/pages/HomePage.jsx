import Contact from '../components/Contact.jsx';
import Experience from '../components/Experience.jsx';
import Hero from '../components/Hero.jsx';
import Skills from '../components/Skills.jsx';
import Certifications from '../components/Certifications.jsx';
import Container from '../components/layout/Container.jsx';
import ProjectCard from '../components/projects/ProjectCard.jsx';
import AssetImage from '../components/ui/AssetImage.jsx';
import { about, headshot } from '../content/profile.js';
import { additionalProjects, featuredProjects } from '../content/projects.js';

export default function HomePage() {
  return (
    <>
      <Hero />
      <section id="projects" tabIndex={-1} className="site-section">
        <Container>
          <div className="work-heading">
            <h2 className="section-heading">Selected work</h2>
            <p className="section-intro">Selected projects, with implementation details and source evidence.</p>
          </div>
          <div className="project-grid">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} prominent />
            ))}
          </div>
          {additionalProjects.length > 0 && (
            <>
              <h2 className="section-heading additional-heading">Additional work</h2>
              <div className="additional-projects">
                {additionalProjects.map((project, index) => (
                  <ProjectCard key={project.id} project={project} index={index} />
                ))}
              </div>
            </>
          )}
        </Container>
      </section>
      <section id="about" tabIndex={-1} className="site-section">
        <Container className="about-layout">
          <div>
            <h2 className="section-heading">About</h2>
            <AssetImage
              src={headshot.src}
              alt={headshot.alt}
              width={headshot.width}
              height={headshot.height}
              className="about-portrait"
            />
          </div>
          <div className="about-copy">
            {about.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </Container>
      </section>
      <Skills />
      <Certifications />
      <Experience />
      <Contact />
    </>
  );
}
