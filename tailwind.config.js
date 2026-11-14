/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        kids: ['"Quicksand"', '"Comic Neue"', '"Nunito"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'Consolas', 'Monaco', 'monospace'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      colors: {
        kids: {
          bg: '#FFFDF5',
          card: '#FFFFFF',
          sky: '#38BDF8',
          coral: '#FB7185',
          yellow: '#FBBF24',
          amber: '#F59E0B',
          mint: '#34D399',
          purple: '#A78BFA',
          ink: '#1E293B',
          muted: '#64748B',
        },
        studio: {
          bg: '#F8FAFC',
          card: '#FFFFFF',
          cobalt: '#2563EB',
          emerald: '#10B981',
          slate: '#0F172A',
          amber: '#D97706',
          border: '#E2E8F0',
        },
        focus: {
          bg: '#0F172A',
          surface: '#1E293B',
          border: '#334155',
          text: '#F8FAFC',
          muted: '#94A3B8',
          accent: '#38BDF8',
          caret: '#38BDF8',
        }
      },
      animation: {
        'bounce-short': 'bounce 0.5s ease-in-out 1',
        'pulse-fast': 'pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shake': 'shake 0.3s cubic-bezier(.36,.07,.19,.97) both',
      },
      keyframes: {
        shake: {
          '10%, 90%': { transform: 'translate3d(-2px, 0, 0)' },
          '20%, 80%': { transform: 'translate3d(3px, 0, 0)' },
          '30%, 50%, 70%': { transform: 'translate3d(-4px, 0, 0)' },
          '40%, 60%': { transform: 'translate3d(4px, 0, 0)' },
        }
      }
    },
  },
  plugins: [],
}
