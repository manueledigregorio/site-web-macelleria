/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,ts}'],
  theme: {
    extend: {
      colors: {
        cream: '#FBF7F0',
        'cream-dark': '#F0E9DC',
        verde: {
          50: '#ECFDF0',
          100: '#D1FAE5',
          200: '#A7F3D0',
          300: '#6EE7B7',
          400: '#34D399',
          500: '#1B5E20',
          600: '#166534',
          700: '#14532D',
          800: '#0A3A15',
          900: '#052E0F',
          950: '#031F09',
        },
        rosso: {
          50: '#FFF5F4',
          100: '#FFDDD8',
          200: '#FFC2BA',
          300: '#FFA396',
          400: '#E8634F',
          500: '#B7302A',
          600: '#9A2420',
          700: '#7A1A17',
        },
        salvia: {
          50: '#F4F6F0',
          100: '#E5EAD9',
          200: '#CDD8B8',
          300: '#A8B88E',
          400: '#8A9E6F',
          500: '#6B7F5E',
          600: '#556647',
          700: '#3F4D34',
        },
        carbone: '#1A1A1A',
        oro: {
          DEFAULT: '#C8A96E',
          light: '#E0D1AB',
          dark: '#A8873F',
        },
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        serif: ['DM Serif Display', 'serif'],
      },
      borderRadius: {
        bento: '20px',
        'bento-lg': '24px',
      },
    },
  },
  plugins: [],
};
