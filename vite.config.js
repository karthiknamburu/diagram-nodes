import { defineConfig } from 'vite';
import preact from '@vitejs/plugin-preact';

export default defineConfig({
  base: "/preact-redwood-diagram/",
  plugins: [preact()],
  server: {
    host: true,
    port: 3000
  }
});
