import { defineTheme } from '@astryxdesign/core/theme';
import { neutralTheme } from '@astryxdesign/theme-neutral';

export const portfolioDarkTheme = defineTheme({
  name: 'portfolio-dark',
  extends: neutralTheme,

  color: {
    accent: ['#8B6B4A', '#C49A70'],
    neutralStyle: 'warm',
    contrast: 'standard',
  },



  radius: {
    base: 4,
    multiplier: 0.75,
  },

  motion: {
    fast: 175,
    medium: 410,
    slow: 975,
    ratio: 0.75,
    character: 'crisp',
  },
});