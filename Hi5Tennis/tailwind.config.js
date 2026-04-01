/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Hi5Tennis Brand
        court: {
          50:  '#f0fdf0',
          100: '#dcfce7',
          200: '#bbf7d0',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        },
        ball: {
          DEFAULT: '#c6f135',
          dark:    '#9ccc00',
        },
        navy: {
          DEFAULT: '#1a2b4a',
          light:   '#2d4a7a',
        },
        // Role colors
        player:    '#3b82f6',
        captain:   '#8b5cf6',
        organizer: '#f59e0b',
        // Status
        live:      '#ef4444',
        confirmed: '#10b981',
        pending:   '#f59e0b',
        draft:     '#6b7280',
        disputed:  '#f97316',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        card:  '0 1px 3px 0 rgb(0 0 0 / 0.08), 0 1px 2px -1px rgb(0 0 0 / 0.06)',
        sheet: '0 -4px 24px 0 rgb(0 0 0 / 0.12)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
}
