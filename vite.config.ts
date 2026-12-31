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
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    // Split the big, rarely-changing libraries into their own chunks so a
    // content change doesn't force visitors to re-download React and
    // framer-motion on every deploy.
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          motion: ['framer-motion'],
          icons: ['lucide-react'],
        },
      },
    },
    chunkSizeWarningLimit: 900,
  },
});
