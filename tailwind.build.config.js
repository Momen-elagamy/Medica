/** Build config: his tokens, plus the medical-* names his templates already use. */
const base = require('./tailwind.config.js');

const medical = {
  'medical-blue': '#1d4ed8',
  'medical-green': '#0b7a5c',
  'dark-blue': '#1e40af',
  'dark-green': '#0b7a5c',
  ink: '#0f172a',
  sand: { 50: '#fbfaf8', 100: '#f5f2ec', 200: '#e9e4d9', 300: '#d8d1c2' },
  accent: { 50: '#fdf6ec', 400: '#e0a355', 500: '#c98a3a', 600: '#a86f2b' },
};

module.exports = {
  ...base,
  theme: {
    ...base.theme,
    extend: {
      ...(base.theme && base.theme.extend ? base.theme.extend : {}),
      colors: { ...((base.theme && base.theme.extend && base.theme.extend.colors) || {}), ...medical },
      fontFamily: {
        sans: ['Inter', 'Noto Kufi Arabic', 'system-ui', 'sans-serif'],
        display: ['Inter', 'Noto Kufi Arabic', 'system-ui', 'sans-serif'],
        arabic: ['Noto Kufi Arabic', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
};
