import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // En développement, toutes les requêtes vers /api sont redirigées
    // vers le backend Express (port 3000). Ainsi le frontend peut appeler
    // simplement fetch("/api/etudiants") sans se soucier du CORS.
    proxy: {
      "/api": {
        target: "http://localhost:3000",
        changeOrigin: true,
      },
    },
  },
})
