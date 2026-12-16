/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#F97316',
          hover: '#EA580C',
          dark: '#9A3412',
          coral: '#F97316',
          'coral-hover': '#EA580C',
          cream: '#FAF7F2',
          sand: '#F5EFE6',
          soft: '#FFF7ED',
        },
        ink: {
          DEFAULT: '#1C1917',
          body: '#57534E',
          mute: '#78716C',
        },
        hairline: {
          DEFAULT: '#E6DFD3',
          soft: '#F0EAE0',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px',
        'pill': '100px',
      },
      boxShadow: {
        'whisper': '0 1px 3px rgba(28, 25, 23, 0.05)',
        'card': '0 4px 16px rgba(28, 25, 23, 0.05)',
        'card-hover': '0 12px 28px -6px rgba(249, 115, 22, 0.16)',
      },
    },
  },
  plugins: [],
};
