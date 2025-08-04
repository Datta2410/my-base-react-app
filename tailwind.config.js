/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FF7A59',
          light: '#FFE4E0', // cancel button color
        },
        social: {
          facebook: '#4267B2',
          instagram: '#E1306C',
        },
        text: {
          primary: '#333333',
          secondary: '#666666',
        },
        border: {
          input: '#E5E7EB',
        },
        background: {
          DEFAULT: 'rgba(237, 220, 220, 1)',
        },
        'brand-blue': '#4267B2',
        'brand-gray': 'rgba(237, 220, 220, 1)',
      },
    },
  },
  plugins: [],
} 