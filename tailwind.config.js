/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: '#2dd4bf',
        'accent-glow': 'rgba(45, 212, 191, 0.2)',
        'bg-dark': '#020617',
        'bg-card': 'rgba(15, 23, 42, 0.9)',
        'text-primary': '#f8fafc',
        'text-secondary': '#94a3b8',
        'border-primary': 'rgba(51, 65, 85, 0.5)',
      },
      fontFamily: {
        heading: ['Outfit', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'bg-move': 'bgMove 20s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        bgMove: {
          from: { transform: 'scale(1)' },
          to: { transform: 'scale(1.1)' },
        }
      }
    },
  },
  plugins: [],
}
