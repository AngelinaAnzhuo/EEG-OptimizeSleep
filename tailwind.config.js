/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        night: {
          950: '#05060f',
          900: '#0a0c1c',
          800: '#10142b',
          700: '#161b3a',
        },
        neon: {
          blue: '#5b8cff',
          purple: '#a78bff',
          pink: '#f472d0',
          cyan: '#2dd4bf',
        },
        day: {
          50: '#f7f9fc',
          100: '#eef2f9',
          200: '#e2e8f4',
          300: '#cbd5e6',
          400: '#94a3c4',
          500: '#64748b',
          600: '#475569',
        },
        accent: {
          blue: '#5b8cff',
          pink: '#f472d0',
          cyan: '#2dd4bf',
          purple: '#a78bff',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Sora', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        breathe: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.75', transform: 'scale(1.06)' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        waveDraw: {
          '0%': { strokeDashoffset: '1200' },
          '100%': { strokeDashoffset: '0' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.9)', opacity: '0.6' },
          '100%': { transform: 'scale(1.9)', opacity: '0' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 24px rgba(91,140,255,0.45)' },
          '50%': { boxShadow: '0 0 48px rgba(91,140,255,0.85), 0 0 80px rgba(167,139,255,0.4)' },
        },
        ripple: {
          '0%': { transform: 'scale(0.5)', opacity: '0.5' },
          '100%': { transform: 'scale(2.4)', opacity: '0' },
        },
      },
      animation: {
        breathe: 'breathe 5s ease-in-out infinite',
        floaty: 'floaty 6s ease-in-out infinite',
        slideUp: 'slideUp 0.5s ease-out both',
        waveDraw: 'waveDraw 2.6s ease-out forwards',
        pulseRing: 'pulseRing 2.5s ease-out infinite',
        glowPulse: 'glowPulse 3.2s ease-in-out infinite',
        ripple: 'ripple 2.8s ease-out infinite',
      },
    },
  },
  plugins: [],
};
