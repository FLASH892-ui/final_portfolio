
import { Button } from '@astryxdesign/core/Button';
import { Stack } from '@astryxdesign/core/Stack';

export default function HeroActions() {
  return (
    <Stack direction="horizontal" wrap="wrap" gap={3}>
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
  );
}
