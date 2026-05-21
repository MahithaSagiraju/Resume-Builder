import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    // html2pdf.js depends on html2canvas, which cannot parse Tailwind v4 oklch colors
    alias: {
      html2canvas: 'html2canvas-pro',
    },
  },
  optimizeDeps: {
    include: ['html2pdf.js', 'html2canvas-pro'],
  },
})
