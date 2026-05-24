import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary vibrant palette - Coral Orange + Sky Blue + Midnight Navy
        coral: '#FF6F61',
        'coral-light': '#FFB5A4',
        'coral-dark': '#E85A4F',
        sky: '#4DB6E2',
        'sky-light': '#8FD7F2',
        'sky-dark': '#2696C8',
        navy: '#1A2A40',
        'navy-light': '#2A3A50',
        'navy-dark': '#0A1A2E',
        
        // Secondary accents
        purple: '#7D3FFF',
        'neon-green': '#39FF14',
        aqua: '#00FFFF',
        gold: '#FFD700',
        cream: '#FFF5E1',
      },
      backgroundImage: {
        'gradient-sunset': 'linear-gradient(135deg, #FF7E5F 0%, #FD3A69 50%, #6A0572 100%)',
        'gradient-coral-sky': 'linear-gradient(135deg, #FF6F61 0%, #4DB6E2 100%)',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'float': 'float 3s ease-in-out infinite',
        'slide-down': 'slide-down 0.3s ease-out',
        'slide-up': 'slide-up 0.3s ease-out',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(255, 111, 97, 0.4)' },
          '50%': { boxShadow: '0 0 0 10px rgba(255, 111, 97, 0)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'slide-down': {
          'from': { opacity: '0', transform: 'translateY(-10px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-up': {
          'from': { opacity: '0', transform: 'translateY(10px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      fontFamily: {
        sans: 'var(--font-sans)',
        mono: 'var(--font-mono)',
      },
    },
  },
  plugins: [require('tailwindcss/plugin')],
  darkMode: 'class',
};

export default config;
