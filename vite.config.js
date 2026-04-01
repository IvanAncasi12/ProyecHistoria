import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'






export default defineConfig({

  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    chunkSizeWarningLimit: 1000,
    minify: 'esbuild',
    esbuild: {
      drop: ['console'],
    },
  },
  
  assetsInclude: ['**/*.jpg', '**/*.png', '**/*.webp', '**/*.svg', '**/*.woff', '**/*.woff2'],
  
  server: {
    port: 5173,
    open: true,
  },
})