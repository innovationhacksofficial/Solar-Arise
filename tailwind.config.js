/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50:  '#f0f7f4',
          100: '#daeee5',
          200: '#b7ddcc',
          300: '#88c4ab',
          400: '#55a484',
          500: '#338869',
          600: '#236d54',
          700: '#1b5743',
          800: '#164537',
          900: '#0F4C3A',
          950: '#073B2A',
        },
        solar: {
          50:  '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#F5B700',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        },
        surface:  '#F3F8F5',
        'surface-alt': '#F8FAF9',
        border:   '#E2EAE5',
        text: {
          primary:   '#172B24',
          secondary: '#65736B',
        },
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'Manrope', 'sans-serif'],
        body:    ['Inter', 'sans-serif'],
      },
      maxWidth: {
        container: '1280px',
      },
      borderRadius: {
        xl:    '1rem',
        '2xl': '1.25rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        card:       '0 2px 16px 0 rgba(15,76,58,0.07)',
        'card-hover': '0 8px 40px 0 rgba(15,76,58,0.14)',
        float:      '0 4px 24px 0 rgba(15,76,58,0.12)',
      },
      animation: {
        'fade-in':  'fadeIn 0.6s ease forwards',
        'slide-up': 'slideUp 0.6s ease forwards',
      },
      keyframes: {
        fadeIn:  { from: { opacity: 0 }, to: { opacity: 1 } },
        slideUp: { from: { opacity: 0, transform: 'translateY(24px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [],
};
