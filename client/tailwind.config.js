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
        // High-End AI SaaS Theme (Requested Palette)
        app: {
          bg: '#080D18',              // Main Background
          surface: '#101827',         // Secondary Background
          card: '#151F30',            // Card Background
          'card-glass': 'rgba(21, 31, 48, 0.75)',
          border: '#1F2E47',          // Subtle Border
          'border-glow': 'rgba(71, 123, 255, 0.25)',
          primary: '#477BFF',         // Primary Accent
          secondary: '#9B6DFF',       // Secondary Accent
          highlight: '#26D9E8',       // Highlight
          text: '#F5F7FF',            // Primary Text
          muted: '#94A3B8',           // Secondary Text
          dim: '#64748B',
          success: '#10B981',
          warning: '#F59E0B',
          danger: '#EF4444'
        },
        // Mapped for backward compatibility with existing component classes
        neo: {
          bg: '#080D18',
          card: '#151F30',
          subtle: '#101827',
          hover: '#1B263B',
          border: 'rgba(35, 50, 77, 0.85)',
          green: '#26D9E8',
          'green-dark': '#080D18',
          sky: '#477BFF',
          amber: '#F59E0B',
          rose: '#EF4444',
          purple: '#9B6DFF',
          text: '#F5F7FF',
          muted: '#94A3B8',
          dim: '#64748B'
        },
        sf: {
          bg: '#080D18',
          surface: '#101827',
          subtle: '#151F30',
          hover: '#1B263B',
          border: 'rgba(35, 50, 77, 0.85)',
          'border-subtle': '#1F2E47',
          primary: '#477BFF',
          'primary-hover': '#3366EE',
          success: '#10B981',
          warning: '#F59E0B',
          danger: '#EF4444',
          text: '#F5F7FF',
          muted: '#94A3B8',
          dim: '#64748B'
        }
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #477BFF 0%, #9B6DFF 100%)',
        'gradient-highlight': 'linear-gradient(135deg, #26D9E8 0%, #477BFF 100%)',
        'gradient-card': 'linear-gradient(180deg, rgba(27, 40, 63, 0.95) 0%, rgba(21, 31, 48, 0.85) 100%)',
        'gradient-surface': 'linear-gradient(180deg, #101827 0%, #080D18 100%)'
      },
      boxShadow: {
        'glow-primary': '0 0 25px rgba(71, 123, 255, 0.35)',
        'glow-purple': '0 0 25px rgba(155, 109, 255, 0.35)',
        'glow-highlight': '0 0 20px rgba(38, 217, 232, 0.35)',
        'glass-card': '0 8px 32px 0 rgba(0, 0, 0, 0.45)',
        'card-subtle': '0 4px 20px rgba(0, 0, 0, 0.25)'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace']
      }
    },
  },
  plugins: [],
}
