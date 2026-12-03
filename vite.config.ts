import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      ignored: [
        '**/100MEDIA/**',
        '**/100MSDCF/**',
        '**/Camera01/**',
        '**/Entregables/**',
        '**/Fotos 360/**',
        '**/Fotos exported/**',
        '**/insta exported/**',
        '**/tomas terceros/**',
        '**/videos finales/**',
        '**/raw-assets/**',
        '**/Adobe Premiere Pro*/**',
        '**/Animation Composer/**',
      ],
    },
  },
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'framer-motion', 'lucide-react'],
          panorama: ['@photo-sphere-viewer/core', 'three'],
        },
      },
    },
  },
});
