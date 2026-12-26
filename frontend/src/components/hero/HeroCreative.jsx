import { Section } from '@astryxdesign/core/Section';
import { Stack } from '@astryxdesign/core/Stack';
import { Heading } from '@astryxdesign/core/Heading';
import { Text } from '@astryxdesign/core/Text';

import ProfileSelector from './ProfileSelector';
import HeroActions from './HeroActions';
import CreativeComposition from './visuals/CreativeComposition';

export default function HeroCreative({ profile, onProfileChange }) {
  return (
    <Section
      id="home"
      maxWidth="xl"
      padding="2xl"
      className="hero-creative"
    >
      <div className="creative-hero__topline">
        <span>04 / CREATIVE STUDIO</span>
        <span>IMAGINE · EXPERIMENT · CREATE</span>
      </div>

      <div className="creative-hero__layout">
        <Stack gap={5} className="creative-hero__content">
          <Text size="sm" weight="semibold" className="creative-hero__eyebrow">
            DESIGN WITHOUT FIXED BOUNDARIES
          </Text>

          <Heading level={1} type="display-1" className="creative-hero__title">
            Think
            <br />
            <span>in layers.</span>
            <br />
            Create beyond.
          </Heading>

          <Text size="lg" className="creative-hero__description">
            Exploring visual storytelling through graphic design,
            interface design, motion, video and experimental digital art.
          </Text>

          <div className="creative-hero__focus">
            <span>01. GRAPHIC & UI DESIGN</span>
            <span>02. MOTION & VIDEO</span>
            <span>03. VISUAL EXPERIMENTATION</span>
          </div>

          <ProfileSelector
            activeProfile={profile}
            onChange={onProfileChange}
          />

          <HeroActions />
        </Stack>

        <div className="creative-hero__visual">
          <div className="creative-hero__visual-label">
            <span>FIG. 04</span>
            <span>FORM & EXPRESSION</span>
          </div>

          <CreativeComposition />

          <div className="creative-hero__visual-caption">
            IDEAS TAKE SHAPE THROUGH EXPERIMENTATION.
          </div>
        </div>
      </div>
    </Section>
  );
}