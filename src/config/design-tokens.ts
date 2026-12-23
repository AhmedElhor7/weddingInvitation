export const designTokens = {
  colors: {
    ivory: '#FBF8F1',
    cream: '#F4EBD9',
    champagne: '#EAD9B7',
    gold: '#B89146',
    goldLight: '#D6B978',
    goldDark: '#8A6729',
    olive: '#4A533B',
    ink: '#3A352A',
    muted: '#7A6F5D',
  },
  fonts: {
    amiri: 'var(--font-amiri), serif',
    tajawal: 'var(--font-tajawal), sans-serif',
  },
  shadows: {
    palace: '0 18px 48px rgba(138, 103, 41, 0.14)',
    frame: '0 8px 28px rgba(138, 103, 41, 0.10)',
  },
} as const;

export type DesignTokens = typeof designTokens;
