
import { Button } from '@astryxdesign/core/Button';
import { Stack } from '@astryxdesign/core/Stack';

const profiles = [
  ['all', 'All'],
  ['software', 'Software'],
  ['ai', 'AI & Data'],
  ['operations', 'Operations'],
  ['creative', 'Creative'],
];

export default function ProfileSelector({ activeProfile, onChange }) {
  return (
    <Stack direction="horizontal" wrap="wrap" gap={2}>
      {profiles.map(([key, label]) => (
        <Button
          key={key}
          label={label}
          size="md"
          variant={activeProfile === key ? 'primary' : 'ghost'}
          onClick={() => onChange(key)}
        />
      ))}
    </Stack>
  );
}
