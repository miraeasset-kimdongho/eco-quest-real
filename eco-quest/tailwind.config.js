/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        emeraldGlass: 'rgba(52, 211, 153, 0.3)',
        skyGlass: 'rgba(56, 189, 248, 0.3)',
        indigoGlass: 'rgba(99, 102, 241, 0.3)',
      },
    },
  },
  plugins: [],
};

