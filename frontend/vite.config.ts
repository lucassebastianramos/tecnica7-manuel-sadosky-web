import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return ({
  assetsInclude: ['**/*.xlsx'],
  build: {
    outDir: '../frontend-dist',
    emptyOutDir: true,
    target: 'es2020',
    cssCodeSplit: true,
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        // Dejamos que Rollup divida automáticamente las dependencias por ruta lazy
        // (recharts, zod, react-hook-form, react-icons/fa quedan aisladas en sus rutas)
        // para evitar un vendor monolítico de >1MB en la carga inicial sin generar ciclos TDZ.
        manualChunks(id: string): string | undefined {
          if (id.includes('node_modules/react/') || id.includes('node_modules/react-dom/') || id.includes('node_modules/scheduler/')) {
            return 'react-core';
          }
          if (id.includes('node_modules/react-router')) {
            return 'router';
          }
          if (id.includes('node_modules/framer-motion')) {
            return 'motion';
          }
          return undefined;
        },
      },
    },
  },
  server: {
    // listen on all network interfaces so dev server is reachable externally
    host: true,
    port: 8080,
    // allow specific external hostnames to avoid host-check blocking
    allowedHosts: ['tecnica7ldz.edu.ar', 'www.tecnica7ldz.edu.ar', 'manuelsadosky.tecnica7ldz.edu.ar', 'localhost', '127.0.0.1'],
    watch: {
      ignored: ['**/*.timestamp-*.mjs'],
    },
    proxy: {
      '/api': {
        // use env var when provided (frontend/.env VITE_BACKEND_URL), otherwise local backend
        target: env.VITE_BACKEND_URL || 'http://127.0.0.1:3000',
        changeOrigin: true,
        secure: false,
      },
    },
  },
  plugins: [
    react(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  });
});
