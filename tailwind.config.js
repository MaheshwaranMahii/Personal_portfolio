/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0f1e',
        foreground: '#e6f1ff',
        neon: {
          green: '#00ff9c',
          blue: '#00e5ff',
          purple: '#a78bfa',
        }
      },
      boxShadow: {
        'neon': '0 0 20px rgba(0, 255, 156, 0.4), 0 0 40px rgba(0, 229, 255, 0.25)'
      },
      backgroundImage: {
        'grid': 'radial-gradient(circle at 1px 1px, rgba(0,229,255,0.12) 1px, transparent 0)'
      },
      animation: {
        float: 'float 8s ease-in-out infinite',
        twinkle: 'twinkle 2.5s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        twinkle: {
          '0%, 100%': { opacity: 0.2 },
          '50%': { opacity: 0.9 },
        },
      }
    },
  },
  plugins: [],
}





