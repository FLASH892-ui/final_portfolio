
import FadeInSection from './FadeInSection';
import { experiences } from './experience/experienceData';

export default function Experience() {
  return (
    <section id="experience" className="experience-section">
      <FadeInSection>
        <div className="experience-heading">
          <p>05 / EXPERIENCE & BACKGROUND</p>
          <h2>The journey so far.</h2>
          <span>
            Education, independent development and practical experience
            that continue to shape my work.
          </span>
        </div>

        <div className="experience-timeline">
          {experiences.map((item, index) => (
            <article className="experience-item" key={item.id}>
              <div className="experience-marker">
                <span>{String(index + 1).padStart(2, '0')}</span>
              </div>

              <div className="experience-card">
                <div className="experience-card-meta">
                  <span>{item.type}</span>

                  <span className={`experience-status ${item.status}`}>
                    {item.status === 'ongoing' ? 'Ongoing' : 'Completed'}
                  </span>
                </div>

                <h3>{item.title}</h3>

                <p className="experience-place">
                  {item.organisation}
                </p>

                <p className="experience-period">
                  {item.period.label ||
                    [item.period.start, item.period.end || 'Present']
                      .filter(Boolean)
                      .join(' – ')}
                </p>

                <p className="experience-description">
                  {item.description}
                </p>

                {item.responsibilities.length > 0 && (
                  <ul className="experience-responsibilities">
                    {item.responsibilities.map(task => (
                      <li key={task}>{task}</li>
                    ))}
                  </ul>
                )}

                {item.technologies.length > 0 && (
                  <div className="experience-tags">
                    {item.technologies.map(technology => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                )}

                {item.link && (
                  <a
                    className="experience-link"
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Explore more ↗
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </FadeInSection>
    </section>
  );
}
