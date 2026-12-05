/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./app.js"],
  theme: {
    extend: {
      colors: {
        mousse: {
          DEFAULT: '#2E4036',
          deep: '#1C2822',
          dark: '#23322A',
          light: '#3D5447',
          surface: '#34493E'
        },
        argile: {
          DEFAULT: '#CC5833',
          hover: '#B54926',
          light: '#E26E49',
          subtle: 'rgba(204, 88, 51, 0.12)'
        },
        creme: {
          DEFAULT: '#F2F0E9',
          pure: '#FAF9F5',
          darker: '#E5E2D8',
          surface: '#ECE8DF'
        },
        charbon: {
          DEFAULT: '#1A1A1A',
          pure: '#111111',
          muted: '#282828',
          border: '#333333'
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Outfit"', 'sans-serif'],
        display: ['"Outfit"', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'serif'],
        mono: ['"IBM Plex Mono"', 'monospace']
      },
      borderRadius: {
        '2rem': '2rem',
        '2.5rem': '2.5rem',
        '3rem': '3rem',
        '4rem': '4rem'
      }
    }
  },
  plugins: []
};
