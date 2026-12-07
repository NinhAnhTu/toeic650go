import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base khớp tên repo để chạy được trên GitHub Pages: https://<user>.github.io/toeic650go/
export default defineConfig({
  base: '/toeic650go/',
  plugins: [react()],
  server: { port: 5175, open: true },
});
