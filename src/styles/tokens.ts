export const tokens = {
  colors: {
    brand: {
      orange: '#FC8019',
      orangeLight: '#FF9A3D',
      orangeDark: '#E06909',
      cream: '#FFF3E8',
      peach: '#FFE4CC',
    },
    text: {
      primary: '#282C3F',
      secondary: '#686B78',
      muted: '#93959F',
      inverse: '#FFFFFF',
    },
    surface: {
      light: '#FFFFFF',
      subtle: '#F1F1F6',
      darkCharcoal: '#181A24',
      darkCard: '#222533',
      darkElevated: '#2A2E3F',
    },
    semantic: {
      success: '#60B246',
      ratingGreen: '#48C479',
      warning: '#F59E0B',
      danger: '#E23744',
    },
  },
  glass: {
    lightBg: 'rgba(255, 255, 255, 0.58)',
    lightBorder: 'rgba(255, 255, 255, 0.65)',
    darkBg: 'rgba(40, 44, 63, 0.58)',
    darkBorder: 'rgba(255, 255, 255, 0.12)',
    blur: 'blur(18px) saturate(160%)',
  },
  radii: {
    card: '20px',
    cardLg: '24px',
    pill: '9999px',
  },
} as const;
