module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        moss: '#41483B',
        olive: '#626A55',
        forest: '#242C24',
        foliage: '#354735',
        mist: '#D1D0C7',
        stone: '#96968C',
        earth: '#554B3D',
        bark: '#39372E',
        paper: '#E9E7DE',
        graphite: '#292D29',
      },
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        collage: '6px 8px 0px rgba(36, 44, 36, 0.28), 0 12px 28px rgba(41, 45, 41, 0.16)',
        'collage-hover': '8px 11px 0px rgba(36, 44, 36, 0.42), 0 18px 34px rgba(41, 45, 41, 0.22)',
        retro: '3px 3px 0px #242C24',
        'retro-sm': '2px 2px 0px #242C24',
      },
    },
  },
  plugins: [],
};
