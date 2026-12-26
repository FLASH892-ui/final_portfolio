import { Section } from '@astryxdesign/core/Section';
import { Stack } from '@astryxdesign/core/Stack';
import { Heading } from '@astryxdesign/core/Heading';
import { Text } from '@astryxdesign/core/Text';

import ProfileSelector from './ProfileSelector';
import HeroActions from './HeroActions';
import NeuralNetwork from './visuals/NeuralNetwork';

export default function HeroAI({ profile, onProfileChange }) {
  return (
    <Section
      id="home"
      maxWidth="xl"
      padding="2xl"
      className="hero-ai"
    >
      <div className="ai-hero__topline">
        <span>02 / ARTIFICIAL INTELLIGENCE</span>
        <span>LEARN · REASON · CREATE</span>
      </div>

      <div className="ai-hero__layout">
        <Stack gap={5} className="ai-hero__content">
          <Text size="sm" weight="semibold" className="ai-hero__eyebrow">
            EXPLORING INTELLIGENT SYSTEMS
          </Text>

          <Heading level={1} type="display-1" className="ai-hero__title">
            Beyond
            <br />
            <span>automation.</span>
            <br />
            Into intelligence.
          </Heading>

          <Text size="lg" className="ai-hero__description">
            Exploring AI engineering, local models, retrieval systems
            and intelligent agents that turn information into useful action.
          </Text>

          <div className="ai-hero__focus">
            <span>01. AI ENGINEERING & LLMs</span>
            <span>02. RAG & KNOWLEDGE SYSTEMS</span>
            <span>03. AGENTS & ORCHESTRATION</span>
          </div>

          <ProfileSelector
            activeProfile={profile}
            onChange={onProfileChange}
          />

          <HeroActions />
        </Stack>

        <div className="ai-hero__visual">
          <div className="ai-hero__visual-label">
            <span>FIG. 02</span>
            <span>NEURAL CONNECTIONS</span>
          </div>

          <NeuralNetwork />

          <div className="ai-hero__visual-caption">
            CONNECTING INFORMATION. GENERATING INTELLIGENCE.
          </div>
        </div>
      </div>
    </Section>
  );
}