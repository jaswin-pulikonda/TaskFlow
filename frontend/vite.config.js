import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite configuration for the TaskFlow frontend
// The proxy section forwards /api requests to the backend (port 5000)
// so we don't need to handle CORS manually.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
})
