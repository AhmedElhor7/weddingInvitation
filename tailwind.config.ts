import type { Config } from 'tailwindcss';
import { designTokens } from './src/config/design-tokens';

const config: Config = {
  content: [
    './src/app/**/*.{ts,tsx}',
    './src/components/**/*.{ts,tsx}',
    './src/config/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: designTokens.colors,
      fontFamily: {
        amiri: [designTokens.fonts.amiri],
        tajawal: [designTokens.fonts.tajawal],
      },
      boxShadow: designTokens.shadows,
    },
  },
  plugins: [],
};

export default config;
