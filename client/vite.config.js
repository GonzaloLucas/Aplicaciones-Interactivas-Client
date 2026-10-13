import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // todo pedido que empiece con /api se manda al backend (puerto 4002) sin el /api
      // ej: el front pide /api/cart  ->  vite pide http://localhost:4002/cart
      // asi el navegador no bloquea el pedido por CORS (solo funciona con npm run dev)
      '/api': {
        target: 'http://localhost:4002',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
})
