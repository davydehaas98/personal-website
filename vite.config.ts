import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    outDir: 'build',
    // Fingerprinted JS/CSS go to /static/ (cached forever by nginx); public/assets/ keeps the unhashed images.
    assetsDir: 'static',
    // Never inline assets as data: URIs into scripts/styles; keep every asset a separate file.
    assetsInlineLimit: 0,
  },
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['src/**/*.test.{ts,tsx}'],
    setupFiles: ['@testing-library/jest-dom/vitest'],
    // The tests that read index.css as text (?raw).
    css: { include: [/\.css\?raw$/] },
    coverage: { provider: 'v8', include: ['src/**/*.{ts,tsx}'], reporter: ['text', 'html'] },
  },
})
