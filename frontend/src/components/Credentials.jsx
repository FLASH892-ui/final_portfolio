
import FadeInSection from './FadeInSection';
import {
  credentialProfiles,
  credentials,
} from './credentials/credentialsData';
import CredentialGrid from './credentials/CredentialGrid';

export default function Credentials({ profile = 'all' }) {
  const content = credentialProfiles[profile] || credentialProfiles.all;

  return (
    <section id="credentials" className="credentials-section">
      <FadeInSection>
        <div className="credentials-heading">
          <p>{content.eyebrow}</p>
          <h2>{content.title}</h2>
          <span>{content.description}</span>
        </div>

        <CredentialGrid credentials={credentials} />
      </FadeInSection>
    </section>
  );
}