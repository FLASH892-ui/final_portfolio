
import { Section } from '@astryxdesign/core/Section';
import { Stack } from '@astryxdesign/core/Stack';
import { Text } from '@astryxdesign/core/Text';
import { Heading } from '@astryxdesign/core/Heading';
import { Button } from '@astryxdesign/core/Button';

const copy = {
  all: [
    'A multidisciplinary technologist',
    'Developer. AI Explorer. Problem Solver.',
    'I build software, explore practical AI systems, improve digital workflows, and create visual content.',
  ],
  software: [
    'Software Engineering',
    'Building useful software, end to end.',
    'Frontend interfaces, backend services, APIs, databases, and practical developer tooling.',
  ],
  ai: [
    'AI & Data',
    'Exploring how intelligent systems work.',
    'LLMs, RAG, AI agents, automation, and hands-on AI response evaluation.',
  ],
  operations: [
    'Digital Operations',
    'Making digital work clearer and more reliable.',
    'Content workflows, online communities, research, documentation, and careful quality checks.',
  ],
  creative: [
    'Creative Work',
    'Turning ideas into visual experiences.',
    'Video editing, motion experiments, graphic design, and visual storytelling.',
  ],
};

const options = [
  ['all', 'All'],
  ['software', 'Software'],
  ['ai', 'AI & Data'],
  ['operations', 'Operations'],
  ['creative', 'Creative'],
];

export default function Hero({ profile = 'all', onProfileChange = () => {} }) {
  const [eyebrow, title, summary] = copy[profile] || copy.all;

  return (
    <section
      id="home"
      className="min-h-[85vh] flex items-center scroll-mt-24"
    >
      <Section
        variant="transparent"
        maxWidth={1280}
        padding={8}
      >
        <Stack
          direction="vertical"
          gap={6}
          maxWidth={1000}
          className="mx-auto w-full"
        >
          <Text type="label" color="accent" weight="semibold">
            {eyebrow}
          </Text>

          <Stack direction="vertical" gap={2}>
            <Heading
              level={1}
              type="display-1"
              weight="bold"
              textWrap="balance"
              className="tracking-tight"
            >
              Avinandan Maity.
            </Heading>

            <Heading
              level={2}
              type="display-3"
              weight="medium"
              color="secondary"
              textWrap="balance"
            >
              {title}
            </Heading>
          </Stack>

          <Text
            type="large"
            color="secondary"
            textWrap="pretty"
          >
            {summary}
          </Text>

          <Stack
            direction="vertical"
            gap={3}
            className="pt-4"
          >
            <Text type="label" color="secondary">
              EXPLORE BY DISCIPLINE
            </Text>

            <Stack
              direction="horizontal"
              wrap="wrap"
              gap={2}
            >
              {options.map(([key, label]) => (
                <Button
                  key={key}
                  label={label}
                  size="sm"
                  variant={profile === key ? 'primary' : 'ghost'}
                  onClick={() => onProfileChange(key)}
                />
              ))}
            </Stack>
          </Stack>

          <Stack
            direction="horizontal"
            wrap="wrap"
            gap={3}
            className="pt-3"
          >
            <Button
              label="Explore work"
              variant="primary"
              href="#projects"
            />

            <Button
              label="View resume"
              variant="secondary"
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            />

            <Button
              label="Contact"
              variant="ghost"
              href="#contact"
            />
          </Stack>
        </Stack>
      </Section>
    </section>
  );
}
