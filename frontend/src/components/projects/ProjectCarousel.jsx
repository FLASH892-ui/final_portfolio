
import { useRef, useState } from 'react';

export default function ProjectCarousel({ projects = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStart = useRef(null);
  const touchEnd = useRef(null);

  const total = projects.length;

  const previous = () => {
    setActiveIndex((current) =>
      current === 0 ? total - 1 : current - 1
    );
  };

  const next = () => {
    setActiveIndex((current) =>
      current === total - 1 ? 0 : current + 1
    );
  };

  const handleTouchStart = (event) => {
    touchStart.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    touchEnd.current = event.changedTouches[0].clientX;

    if (touchStart.current === null) return;

    const distance = touchStart.current - touchEnd.current;

    if (Math.abs(distance) > 50) {
      if (distance > 0) next();
      else previous();
    }

    touchStart.current = null;
    touchEnd.current = null;
  };

  if (!total) return null;

  const project = projects[activeIndex];

  return (
    <div className="project-carousel">
      <article
        className="project-slide"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="project-preview">
          {project.preview ? (
            <img src={project.preview} alt={`${project.title} preview`} />
          ) : (
            <div className="project-preview-placeholder">
              <span>PROJECT PREVIEW</span>
              <span>COMING SOON</span>
            </div>
          )}
        </div>

        <div className="project-information">
          <div className="project-meta">
            <span>{project.category}</span>
            <span className="project-status">
              {project.status === 'published' ? 'Published' : 'Coming soon'}
            </span>
          </div>

          <h3>{project.title}</h3>
          <p>{project.description}</p>

          {project.stack?.length > 0 && (
            <div className="project-stack">
              {project.stack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          )}

          {project.status === 'published' && (
            <div className="project-links">
              {project.github && (
                <a href={project.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              )}
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noreferrer">
                  Live Demo
                </a>
              )}
            </div>
          )}
        </div>
      </article>

      <div className="project-carousel-controls">
        <span>
          {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>

        <div className="project-arrows">
          <button
            type="button"
            onClick={previous}
            aria-label="Previous project"
            disabled={total < 2}
          >
            ←
          </button>

          <button
            type="button"
            onClick={next}
            aria-label="Next project"
            disabled={total < 2}
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
