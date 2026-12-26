
import { Section } from '@astryxdesign/core/Section';
import { Stack } from '@astryxdesign/core/Stack';
import { Heading } from '@astryxdesign/core/Heading';
import { Text } from '@astryxdesign/core/Text';

import ProfileSelector from './ProfileSelector';
import HeroActions from './HeroActions';
import NeonIdentity from './visuals/NeonIdentity';

const disciplines = [
  'SOFTWARE ENGINEERING',
  'ARTIFICIAL INTELLIGENCE',
  'SYSTEMS THINKING',
  'CREATIVE DESIGN',
];

export default function HeroAll({ profile, onProfileChange }) {
  return (
    <Section
      id="home"
      maxWidth="xl"
      padding="2xl"
      className="hero-all"
    >
      <div className="hero-all__topline">
        <span>00 / PERSONAL PORTFOLIO</span>
        <span>ENGINEERING · INTELLIGENCE · CREATIVITY</span>
      </div>

      <div className="hero-all__layout">
        <Stack gap={5} className="hero-all__content">
          <Text size="sm" weight="semibold" className="hero-all__eyebrow">
            DEVELOPER · DESIGNER · PROBLEM SOLVER
          </Text>

          <Heading level={1} type="display-1" className="hero-all__title">
            Building
            <br />
            beyond
            <br />
            <span>boundaries.</span>
          </Heading>

          <Text size="lg" className="hero-all__description">
            I explore the intersection of software engineering,
            artificial intelligence, systems thinking and creative design
            to build meaningful digital experiences.
          </Text>

          <ProfileSelector
            activeProfile={profile}
            onChange={onProfileChange}
          />

          <HeroActions />
        </Stack>

        <div className="hero-all__visual">
          <div className="hero-all__visual-label">
            <span>FIG. 00</span>
            <span>AN INTERCONNECTED MINDSET</span>
          </div>

          <NeonIdentity />

          <div className="hero-all__visual-caption">
            IDEAS · CONNECTIONS · POSSIBILITIES
          </div>
        </div>
      </div>

      <div className="hero-all__disciplines">
        {disciplines.map((discipline, index) => (
          <span key={discipline}>
            <span className="hero-all__discipline-number">
              0{index + 1}
            </span>
            {discipline}
          </span>
        ))}
      </div>
    </Section>
  );
}
