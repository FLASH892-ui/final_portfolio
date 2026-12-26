
import { useEffect, useRef, useState } from 'react';

export default function CredentialGrid({ credentials = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [previewOpen, setPreviewOpen] = useState(false);
  const touchStart = useRef(null);

  const total = credentials.length;
  const credential = credentials[activeIndex];

  const previous = () => {
    setActiveIndex(current => (current === 0 ? total - 1 : current - 1));
  };

  const next = () => {
    setActiveIndex(current => (current === total - 1 ? 0 : current + 1));
  };

  const handleTouchStart = event => {
    touchStart.current = event.touches[0].clientX;
  };

  const handleTouchEnd = event => {
    if (touchStart.current === null) return;

    const distance = touchStart.current - event.changedTouches[0].clientX;

    if (Math.abs(distance) > 50 && total > 1) {
      if (distance > 0) next();
      else previous();
    }

    touchStart.current = null;
  };

  useEffect(() => {
    if (!previewOpen) return;

    const handleEscape = event => {
      if (event.key === 'Escape') setPreviewOpen(false);
    };

    window.addEventListener('keydown', handleEscape);

    return () => window.removeEventListener('keydown', handleEscape);
  }, [previewOpen]);

  if (!total) return null;

  return (
    <div className="credential-carousel">
      <div
        className="credentials-grid"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <article className="credential-card">
          <div className="credential-card-top">
            <span className="credential-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M7 3.75h7l4 4v12.5H7a2 2 0 0 1-2-2V5.75a2 2 0 0 1 2-2Z" />
                <path d="M14 3.75v4h4M8.5 12h7M8.5 15.5h7" />
              </svg>
            </span>

            <span className="credential-number">
              {String(activeIndex + 1).padStart(2, '0')}
            </span>
          </div>

          <div className="credential-card-content">
            <span className="credential-issuer">{credential.issuer}</span>
            <h3>{credential.title}</h3>
            <p>{credential.description}</p>
          </div>

          <div className="credential-card-footer">
            <span>{credential.category}</span>

            {credential.status === 'published' ? (
              <button
                type="button"
                className="credential-preview-button"
                onClick={() => setPreviewOpen(true)}
                disabled={!credential.image && !credential.certificateUrl}
              >
                Preview Certificate
              </button>
            ) : (
              <span className="credential-status">Coming Soon</span>
            )}
          </div>
        </article>
      </div>

      {total > 1 && (
        <div className="credential-carousel-controls">
          <span>
            {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>

          <div className="credential-arrows">
            <button type="button" onClick={previous} aria-label="Previous certificate">
              ←
            </button>
            <button type="button" onClick={next} aria-label="Next certificate">
              →
            </button>
          </div>
        </div>
      )}

      {previewOpen && (
        <div
          className="credential-preview-overlay"
          onClick={() => setPreviewOpen(false)}
        >
          <div
            className="credential-preview-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`Certificate preview: ${credential.title}`}
            onClick={event => event.stopPropagation()}
          >
            <div className="credential-preview-header">
              <div>
                <h3>{credential.title}</h3>
                <p>{credential.issuer}</p>
              </div>

              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                aria-label="Close certificate preview"
              >
                ×
              </button>
            </div>

            <div className="credential-preview-content">
              {credential.image ? (
                <img src={credential.image} alt={`${credential.title} certificate`} />
              ) : (
                <iframe
                  src={credential.certificateUrl}
                  title={`${credential.title} certificate`}
                />
              )}
            </div>

            {credential.verificationUrl && (
              <a
                href={credential.verificationUrl}
                target="_blank"
                rel="noreferrer"
                className="credential-verification-link"
              >
                Verify credential ↗
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
