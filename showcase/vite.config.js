import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode, command }) => {
  // A production build without the photo server address would publish a site that can never show
  // the photos you upload in the admin. Stop the build with a clear message instead.
  if (command === 'build') {
    const env = loadEnv(mode, process.cwd(), 'VITE_');
    if (!String(env.VITE_API_URL || '').trim()) {
      throw new Error(
        '\n\nVITE_API_URL is not set, so this website could not load your uploaded photos.\n' +
          'Vercel -> your SHOWCASE project -> Settings -> Environment Variables -> add\n' +
          '  VITE_API_URL = https://YOUR-API-ADDRESS/api\n' +
          'then redeploy. (Locally, put it in showcase/.env.)\n'
      );
    }
  }

  return {
    plugins: [react()],
    // Fixed port: if 5173 is busy Vite stops with a clear error instead of silently moving to 5174,
    // which is the admin site's port.
    server: { port: 5173, strictPort: true },
  };
});