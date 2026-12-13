import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    // Any request that starts with /api is sent to our Express server.
    // This way the frontend can just call fetch('/api/...').
    proxy: {
      '/api': 'http://localhost:3001',
    },
  },
});
