const palette = require('./src/lib/palette.json');

const tokens = Object.fromEntries(
  Object.keys(palette.light).map((key) => [
    key,
    { DEFAULT: palette.light[key], dark: palette.dark[key] },
  ]),
);

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  darkMode: 'class',
  theme: {
    extend: {
      colors: tokens,
    },
  },
  plugins: [],
};
