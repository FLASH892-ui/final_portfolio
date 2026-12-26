import FadeInSection from './FadeInSection';
import ProjectCarousel from './projects/ProjectCarousel';
import { projectProfiles } from './projects/projectData';

export default function Projects({ profile = 'all' }) {
  const content = projectProfiles[profile] || projectProfiles.all;

  const projects = [
    {
      ...content.placeholder,
      status: 'coming-soon',
      preview: null,
      stack: [],
      github: null,
      demo: null,
    },
  ];

  return (
    <section id="projects" className="projects-section">
      <FadeInSection>
        <div className="projects-heading">
          <p>{content.eyebrow}</p>
          <h2>{content.title}</h2>
          <span>{content.description}</span>
        </div>

        <ProjectCarousel projects={projects} />
      </FadeInSection>
    </section>
  );
}