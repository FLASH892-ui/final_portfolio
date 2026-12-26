import { Section } from '@astryxdesign/core/Section';
import { Stack } from '@astryxdesign/core/Stack';
import { Heading } from '@astryxdesign/core/Heading';
import { Text } from '@astryxdesign/core/Text';

import ProfileSelector from './ProfileSelector';
import HeroActions from './HeroActions';
import SoftwareArchitecture from './visuals/SoftwareArchitecture';

export default function HeroSoftware({ profile, onProfileChange }) {
  return (
    <Section
      id="home"
      maxWidth="xl"
      padding="2xl"
      className="hero-software"
    >
      <div className="software-hero__topline">
        <span>01 / SOFTWARE ENGINEERING</span>
        <span>DESIGN · BUILD · INTEGRATE</span>
      </div>

      <div className="software-hero__layout">
        <Stack gap={5} className="software-hero__content">
          <Text size="sm" weight="semibold" className="software-hero__eyebrow">
            ENGINEERING DIGITAL SYSTEMS
          </Text>

          <Heading level={1} type="display-1" className="software-hero__title">
            Beyond
            <br />
            <span>the code.</span>
            <br />
            Into systems.
          </Heading>

          <Text size="lg" className="software-hero__description">
            I build software by connecting interfaces, backend services,
            databases and intelligent tools into cohesive systems.
          </Text>

          <div className="software-hero__focus">
            <span>01. FULL-STACK DEVELOPMENT</span>
            <span>02. SYSTEM INTEGRATION</span>
            <span>03. SOFTWARE ARCHITECTURE</span>
          </div>

          <ProfileSelector
            activeProfile={profile}
            onChange={onProfileChange}
          />

          <HeroActions />
        </Stack>

        <div className="software-hero__visual">
          <div className="software-hero__visual-label">
            <span>FIG. 01</span>
            <span>CONNECTED SYSTEMS</span>
          </div>

          <SoftwareArchitecture />

          <div className="software-hero__visual-caption">
            INDEPENDENT MODULES. CONNECTED INTELLIGENCE.
          </div>
        </div>
      </div>
    </Section>
  );
}