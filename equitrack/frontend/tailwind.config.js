/** @type {import('tailwindcss').Config} */
/**
 * EquiTrack design tokens (Tailwind config)
 * ------------------------------------------------------------------
 * EquiTrack design tokens. Values are CSS variables so the application theme
 * can switch between light and dark without changing component classes.
 *
 * Primary colors identify actions and status; surface and typography tokens
 * are switched by data-theme on the document root.
 */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'rgb(var(--primary) / <alpha-value>)',
          btn: 'rgb(var(--primary-button) / <alpha-value>)',
          hover: 'rgb(var(--primary-hover) / <alpha-value>)',
          light: 'rgb(var(--primary-light) / <alpha-value>)',
        },
        secondary: {
          DEFAULT: 'rgb(var(--secondary) / <alpha-value>)',
          300: 'rgb(var(--secondary-readable) / <alpha-value>)',
          400: 'rgb(var(--secondary-readable) / <alpha-value>)',
        },
        accent: {
          DEFAULT: 'rgb(var(--accent) / <alpha-value>)',
          dark: 'rgb(var(--accent-dark) / <alpha-value>)',
        },
        surface: {
          nav: 'rgb(var(--nav) / <alpha-value>)',
          base: 'rgb(var(--page) / <alpha-value>)',
          sunken: 'rgb(var(--sunken) / <alpha-value>)',
          raised: 'rgb(var(--raised) / <alpha-value>)',
          line: 'rgb(var(--line) / <alpha-value>)',
        },
        cream: 'rgb(var(--cream) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        status: {
          pending: 'rgb(var(--status-pending) / <alpha-value>)',
          progress: 'rgb(var(--status-progress) / <alpha-value>)',
          solved: 'rgb(var(--status-solved) / <alpha-value>)',
          urgent: 'rgb(var(--status-urgent) / <alpha-value>)',
        },
        danger: {
          DEFAULT: 'rgb(var(--danger) / <alpha-value>)',
          light: 'rgb(var(--danger-light) / <alpha-value>)',
        },
      },
      fontFamily: {
        sans: ['"Hanken Grotesk"', 'system-ui', 'sans-serif'],
        display: ['Jost', '"Hanken Grotesk"', 'sans-serif'],
      },
      // Type scale: display (hero) > h1 > h2 > h3 > body > small > tiny
      fontSize: {
        tiny: ['0.8125rem', { lineHeight: '1.125rem' }],
        small: ['0.9375rem', { lineHeight: '1.375rem' }],
        body: ['1.0625rem', { lineHeight: '1.625rem' }],
        h3: ['1.25rem', { lineHeight: '1.75rem', fontWeight: '600' }],
        h2: ['1.625rem', { lineHeight: '2rem', fontWeight: '700' }],
        h1: ['2.125rem', { lineHeight: '2.5rem', fontWeight: '800' }],
        display: ['clamp(2.25rem, 6vw, 4rem)', { lineHeight: '1.05', fontWeight: '800' }],
      },
      borderRadius: { pill: '9999px', card: '1rem' },
      boxShadow: {
        card: 'var(--card-shadow)',
        focus: 'var(--focus-ring)',
      },
      keyframes: {
        'toast-in': { from: { opacity: 0, transform: 'translateY(8px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
      },
      animation: { 'toast-in': 'toast-in 0.2s ease-out' },
    },
  },
  plugins: [],
};
