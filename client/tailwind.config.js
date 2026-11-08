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
        neo: {
          bg: '#090D16',
          card: '#0F172A',
          subtle: '#141E34',
          hover: '#1E293B',
          border: 'rgba(255, 255, 255, 0.16)',
          green: '#00F59B',
          'green-dark': '#050D18',
          sky: '#38BDF8',
          amber: '#F59E0B',
          rose: '#F43F5E',
          purple: '#A855F7',
          text: '#F8FAFC',
          muted: '#94A3B8',
          dim: '#64748B'
        },
        sf: {
          bg: '#090D16',
          surface: '#0F172A',
          subtle: '#141E34',
          hover: '#1E293B',
          border: 'rgba(255, 255, 255, 0.16)',
          'border-subtle': '#1E293B',
          primary: '#00F59B',
          'primary-hover': '#00DC8C',
          success: '#00F59B',
          warning: '#F59E0B',
          danger: '#F43F5E',
          text: '#F8FAFC',
          muted: '#94A3B8',
          dim: '#64748B'
        }
      },
      boxShadow: {
        'brutal-green': '4px 4px 0px #00F59B',
        'brutal-green-sm': '3px 3px 0px #00F59B',
        'brutal-sky': '4px 4px 0px #38BDF8',
        'brutal-amber': '4px 4px 0px #F59E0B',
        'brutal-white': '3px 3px 0px #FFFFFF',
        'brutal-black': '3px 3px 0px #000000',
        'brutal-dark': '4px 4px 0px #1E293B',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace']
      }
    },
  },
  plugins: [],
}
