import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Fixed port: if 5173 is busy Vite stops with a clear error instead of silently moving to 5174,
  // which is the admin site's port.
  server: { port: 5173, strictPort: true },
});
