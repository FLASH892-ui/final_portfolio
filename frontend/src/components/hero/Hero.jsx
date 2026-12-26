import HeroAll from './HeroAll';
import HeroSoftware from './HeroSoftware';
import HeroAI from './HeroAI';
import HeroOperations from './HeroOperations';
import HeroCreative from './HeroCreative';

const heroComponents = {
  all: HeroAll,
  software: HeroSoftware,
  ai: HeroAI,
  operations: HeroOperations,
  creative: HeroCreative,
};

export default function Hero({ profile = 'all', onProfileChange = () => {} }) {
  const ActiveHero = heroComponents[profile] || HeroAll;

  return (
    <ActiveHero
      profile={profile}
      onProfileChange={onProfileChange}
    />
  );
}
