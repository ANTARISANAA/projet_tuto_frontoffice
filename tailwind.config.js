/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#0066CC',
          light: '#f8eced',
          lighter: 'rgba(113, 138, 203, 0.13)',
        },
        success: {
          DEFAULT: '#458C49',
        },
        secondary: {
          DEFAULT: '#00A693',
        },
        gray: {
          light: '#F0F0F0',
          text: '#BDBDBD',
          dark: '#8C8C8C',
        },
        red: {
          DEFAULT: '#D9422E',
        },
        yellow: {
          DEFAULT: '#F6C249',
        },
      },
    },
  },
  plugins: [],
};
