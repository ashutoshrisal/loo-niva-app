/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './context/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],

  darkMode: 'class',

  theme: {
    extend: {
      colors: {
        brand: {
          // Deep professional navy — primary for nav and actions
          blue: '#1E3A8A',
          'blue-hover': '#172E6E',
          'blue-light': '#2C4FB5',
          'blue-soft': '#E8EDF9',
          // Restrained emerald/teal — secondary accent
          green: '#0F766E',
          'green-hover': '#0B5F58',
          'green-light': '#14B8A6',
          'green-soft': '#E6F4F2',
        },
        surface: {
          DEFAULT: 'var(--surface)',
          hover: 'var(--surface-hover)',
          muted: 'var(--surface-muted)',
        },
        edge: {
          DEFAULT: 'var(--edge)',
          strong: 'var(--edge-strong)',
        },
      },

      borderRadius: {
        xl: '1rem',
        '2xl': '1.5rem',
      },

      boxShadow: {
        soft: '0 4px 20px rgba(30, 58, 138, 0.08)',
        card: '0 1px 2px rgba(15, 23, 42, 0.04), 0 1px 3px rgba(15, 23, 42, 0.06)',
      },
    },
  },

  plugins: [],
};
