// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'phosphor-green': '#39FF14', // A bright, neon green
        'terminal-bg': '#0D0208',   // A very dark, almost black background
      },
      fontFamily: {
        'mono': ['"VT323"', 'monospace'], // The retro font we'll use
      },
    },
  },
  plugins: [],
}