import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": {
        target: "https://backspace-backend-1.onrender.com",
        changeOrigin: true,
        secure: true,
        headers: { origin: "https://backspacecoworking.com" },
      },
    },
  },
  optimizeDeps: {
    include: ['lucide-react'],
  },
});