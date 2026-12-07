import './env.js';
import { pool, ensureSchema, DB_NAME } from './db.js';
import cloudinary, { isCloudinaryConfigured } from './cloudinary.js';
import { createApp } from './app.js';

const isProduction = process.env.NODE_ENV === 'production';
const port = Number(process.env.PORT || 5000);

if (!process.env.JWT_SECRET) {
  console.error('JWT_SECRET is missing. Add a long random value to .env and restart.');
  process.exit(1);
}
if (process.env.JWT_SECRET.length < 32) {
  console.warn('JWT_SECRET is short. Use at least 32 random characters.');
}
if (!isCloudinaryConfigured) {
  console.warn('Cloudinary is not configured: uploads will fail until CLOUDINARY_* values are set in .env.');
}

const app = createApp({
  pool,
  cloudinary,
  isCloudinaryConfigured,
  config: {
    isProduction,
    frontendOrigins: (process.env.FRONTEND_ORIGINS || '').split(','),
    maxUploadMb: Number(process.env.MAX_UPLOAD_MB || 8),
    jwtSecret: process.env.JWT_SECRET,
    jwtExpiresIn: process.env.JWT_EXPIRES_IN || '12h',
    // Behind a hosting proxy (Render, Railway, Vercel, ...) the real visitor IP is needed for rate limiting.
    trustProxy: Number(process.env.TRUST_PROXY ?? (isProduction ? 1 : 0)),
  },
});

app.listen(port, () => {
  console.log(`ST Decors API running on http://localhost:${port}`);
});

try {
  await ensureSchema();
  console.log(`MySQL ready (database "${DB_NAME}").`);
} catch (error) {
  console.error(
    `MySQL is NOT ready: ${error.code ? `${error.code} - ` : ''}${error.message}\n` +
      'Check DB_HOST, DB_PORT, DB_USER, DB_PASSWORD and DB_NAME in .env, and that MySQL is running.'
  );
}
