import { useState } from 'react';
import FadeInSection from './FadeInSection';

const initialForm = {
  name: '',
  email: '',
  message: '',
};

const socialLinks = [
  {
    label: 'GitHub',
    description: 'Explore my code and development work.',
    url: 'https://github.com/FLASH892-ui',
    icon: 'github',
  },
  {
    label: 'LinkedIn',
    description: 'Connect with me professionally.',
    url: 'https://www.linkedin.com/in/avinandan-maity-6a4b13307/',
    icon: 'linkedin',
  },
];

function SocialIcon({ type }) {
  if (type === 'github') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const Contact = () => {
  const [formData, setFormData] = useState(initialForm);
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    if (status) setStatus(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSending) return;

    const apiUrl = import.meta.env.VITE_API_URL?.replace(/\/+$/, '');

    if (!apiUrl) {
      setStatus({
        type: 'error',
        message: 'Contact service is not configured. Please try emailing me directly.',
      });
      return;
    }

    setIsSending(true);
    setStatus({
      type: 'loading',
      message: 'Sending your message...',
    });

    try {
      const response = await fetch(`${apiUrl}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setFormData(initialForm);
      setStatus({
        type: 'success',
        message: 'Your message has been sent successfully. Thank you for reaching out!',
      });
    } catch (error) {
      console.error('Contact form submission failed:', error);

      setStatus({
        type: 'error',
        message: 'Unable to send your message right now. Please try again or contact me by email.',
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <FadeInSection>
        <div className="contact-heading">
          <p className="contact-eyebrow">07 / GET IN TOUCH</p>
          <h2>
            Have something
            <br />
            <span>in mind?</span>
          </h2>
          <p className="contact-intro">
            Good ideas begin with conversations. Whether it's an opportunity,
            a collaboration or simply a question, my inbox is open.
          </p>
        </div>

        <div className="contact-layout">
          <aside className="contact-info">
            <div>
              <p className="contact-panel-label">LET'S CONNECT</p>
              <h3>Start a conversation.</h3>
              <p className="contact-panel-description">
                I'm open to meaningful opportunities, interesting projects
                and conversations around technology and creativity.
              </p>

              <div className="contact-detail">
                <span className="contact-detail-icon" aria-hidden="true">
                  @
                </span>
                <div>
                  <span className="contact-detail-label">EMAIL</span>
                  <a href="mailto:maityavinandan079@gmail.com">
                    maityavinandan079@gmail.com
                  </a>
                </div>
              </div>

              <div className="contact-detail">
                <span className="contact-detail-icon" aria-hidden="true">
                  ↗
                </span>
                <div>
                  <span className="contact-detail-label">AVAILABILITY</span>
                  <p>Remote / Global</p>
                </div>
              </div>
            </div>

            <div className="contact-socials">
              <p className="contact-panel-label">FIND ME ELSEWHERE</p>

              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  className="contact-social-link"
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="contact-social-icon">
                    <SocialIcon type={link.icon} />
                  </span>

                  <span className="contact-social-copy">
                    <strong>{link.label}</strong>
                    <small>{link.description}</small>
                  </span>

                  <span className="contact-social-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </aside>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-heading">
              <p className="contact-panel-label">SEND A MESSAGE</p>
              <h3>Let's hear from you.</h3>
              <p>Fill in the details below and I'll get back to you.</p>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-name">Your name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder="How should I address you?"
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
                maxLength={100}
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-email">Email address</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                maxLength={254}
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">Your message</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Tell me what you're thinking..."
                rows={5}
                value={formData.message}
                onChange={handleChange}
                maxLength={5000}
                required
              />
            </div>

            <button
              type="submit"
              className="contact-submit"
              disabled={isSending}
            >
              <span>{isSending ? 'Sending...' : 'Send Message'}</span>
              <span aria-hidden="true">{isSending ? '...' : '↗'}</span>
            </button>

            {status && (
              <p
                className={`contact-status contact-status-${status.type}`}
                role="status"
                aria-live="polite"
              >
                {status.message}
              </p>
            )}

            <p className="contact-form-note">
              Your details are used only to respond to your message.
            </p>
          </form>
        </div>

        <div className="contact-footer-line">
          <span>THANK YOU FOR STOPPING BY.</span>
          <span>BUILT WITH CURIOSITY.</span>
        </div>
      </FadeInSection>
    </section>
  );
};

export default Contact;
