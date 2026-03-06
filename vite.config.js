import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#9A6E32',
          light: '#C59358',
          dark: '#634720',
        },
        richBlack: '#050505',
      },
      backgroundImage: {
        'gold-gradient': "linear-gradient(to bottom right, #9A6E32, #634720)",
        'glass-gradient': "linear-gradient(to b, rgba(255,255,255,0.05), transparent)",
      }
    },
  },
})