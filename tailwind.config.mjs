/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        charcoal: '#23232D',
        surface: '#3B3B45',
        gold: '#CC1C1C',
        'gold-light': '#E03333',
        'gold-dark': '#A01010',
        navy: '#1D4ED8',
        'navy-dark': '#1E3A8A',
        'navy-light': '#3B82F6',
        ink: '#F5F5F5',
        'ink-muted': '#A0A0B0',
      },
      fontFamily: {
        heading: ['Montserrat', 'system-ui', 'sans-serif'],
        body: ['Open Sans', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display': ['3.5rem', { lineHeight: '1.1', fontWeight: '800' }],
        'display-lg': ['5rem', { lineHeight: '1.05', fontWeight: '800' }],
      },
      maxWidth: {
        content: '1200px',
      },
      spacing: {
        section: '96px',
        'section-sm': '56px',
      },
      animation: {
        'fade-up': 'fadeUp 0.4s ease-out forwards',
        'count-up': 'countUp 1s ease-out forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
