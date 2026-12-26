import { Section } from '@astryxdesign/core/Section';
import { Stack } from '@astryxdesign/core/Stack';
import { Heading } from '@astryxdesign/core/Heading';
import { Text } from '@astryxdesign/core/Text';

import ProfileSelector from './ProfileSelector';
import HeroActions from './HeroActions';
import WorkflowSystem from './visuals/WorkflowSystem';

export default function HeroOperations({ profile, onProfileChange }) {
  return (
    <Section
      id="home"
      maxWidth="xl"
      padding="2xl"
      className="hero-operations"
    >
      <div className="operations-hero__topline">
        <span>03 / OPERATIONS & SYSTEMS</span>
        <span>PLAN · COORDINATE · EXECUTE</span>
      </div>

      <div className="operations-hero__layout">
        <Stack gap={5} className="operations-hero__content">
          <Text size="sm" weight="semibold" className="operations-hero__eyebrow">
            TURNING COMPLEXITY INTO CLARITY
          </Text>

          <Heading level={1} type="display-1" className="operations-hero__title">
            Structure
            <br />
            <span>the chaos.</span>
            <br />
            Move forward.
          </Heading>

          <Text size="lg" className="operations-hero__description">
            Exploring the systems behind productive work, from workflow
            automation and process coordination to connected tools and
            operational intelligence.
          </Text>

          <div className="operations-hero__focus">
            <span>01. WORKFLOW AUTOMATION</span>
            <span>02. PROCESS DESIGN & COORDINATION</span>
            <span>03. TOOL INTEGRATION</span>
          </div>

          <ProfileSelector
            activeProfile={profile}
            onChange={onProfileChange}
          />

          <HeroActions />
        </Stack>

        <div className="operations-hero__visual">
          <div className="operations-hero__visual-label">
            <span>FIG. 03</span>
            <span>PROCESS FLOW</span>
          </div>

          <WorkflowSystem />

          <div className="operations-hero__visual-caption">
            STRUCTURE. COORDINATION. EXECUTION.
          </div>
        </div>
      </div>
    </Section>
  );
}