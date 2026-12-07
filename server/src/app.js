import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import multer from 'multer';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { requireAuth } from './auth.js';

export const CATEGORIES = ['wedding', 'reception', 'engagement', 'birthday', 'baby-shower'];

// During local development any localhost / 127.0.0.1 / home-network origin may call the API,
// whichever port Vite ends up on. In production only FRONTEND_ORIGINS is allowed.
const DEV_ORIGIN =
  /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\]|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+)(:\d+)?$/;

const categoryLabel = (category) =>
  category
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export function createApp({ pool, cloudinary, isCloudinaryConfigured = true, config }) {
  const {
    frontendOrigins = [],
    isProduction = false,
    maxUploadMb = 8,
    jwtSecret,
    jwtExpiresIn = '12h',
    trustProxy = 0,
  } = config;

  const allowedOrigins = frontendOrigins.map((origin) => origin.trim().replace(/\/+$/, '')).filter(Boolean);
  const isAllowedOrigin = (origin) =>
    !origin || allowedOrigins.includes(origin) || (!isProduction && DEV_ORIGIN.test(origin));

  const app = express();
  if (trustProxy) app.set('trust proxy', trustProxy);

  app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
  app.use(
    cors({
      // Disallowed origins simply get no CORS headers (the browser blocks them); no server error.
      origin: (origin, callback) => callback(null, isAllowedOrigin(origin)),
      methods: ['GET', 'POST', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
      maxAge: 600,
    })
  );
  app.use(express.json({ limit: '1mb' }));

  const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders: true,
    legacyHeaders: false,
    message: { message: 'Too many login attempts. Please wait a few minutes and try again.' },
  });

  const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: maxUploadMb * 1024 * 1024, files: 1 },
    fileFilter: (req, file, callback) => {
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.mimetype)) {
        return callback(new HttpError(400, 'Only JPG, PNG and WEBP images are allowed.'));
      }
      return callback(null, true);
    },
  });

  const publicPhoto = (row) => ({
    id: String(row.id),
    title: row.title,
    alt: row.alt,
    category: row.category,
    categoryLabel: categoryLabel(row.category),
    src: row.src,
    credit: 'ST Decors',
    created_at: row.created_at,
  });

  const SELECT_PHOTOS =
    'SELECT id, title, alt_text AS alt, category, image_url AS src, created_at FROM gallery_photos ORDER BY created_at DESC, id DESC';

  // ---------- Public ----------
  app.get('/api/health', async (req, res) => {
    let db = false;
    try {
      await pool.query('SELECT 1');
      db = true;
    } catch (error) {
      console.error('Health check: database unreachable -', error.code || error.message);
    }
    res.status(db ? 200 : 503).json({ ok: db, service: 'ST Decors API', db, cloudinary: isCloudinaryConfigured });
  });

  app.get('/api/gallery', async (req, res, next) => {
    try {
      const [rows] = await pool.execute(SELECT_PHOTOS);
      // Never let a browser or CDN keep an old copy: new uploads must show up straight away.
      res.set('Cache-Control', 'no-store');
      res.json(rows.map(publicPhoto));
    } catch (error) {
      next(error);
    }
  });

  // ---------- Admin ----------
  app.post('/api/auth/login', loginLimiter, async (req, res, next) => {
    try {
      if (!jwtSecret) throw new HttpError(500, 'Server is missing JWT_SECRET. Set it in .env and restart the API.');

      const email = String(req.body?.email || '').trim().toLowerCase();
      const password = String(req.body?.password || '');
      const [rows] = await pool.execute('SELECT id, email, password_hash FROM admins WHERE email = ? LIMIT 1', [email]);

      if (!rows.length || !(await bcrypt.compare(password, rows[0].password_hash))) {
        return res.status(401).json({ message: 'Invalid email or password' });
      }

      const token = jwt.sign({ id: rows[0].id, email: rows[0].email }, jwtSecret, { expiresIn: jwtExpiresIn });
      return res.json({ token, admin: { email: rows[0].email } });
    } catch (error) {
      return next(error);
    }
  });

  app.get('/api/admin/gallery', requireAuth, async (req, res, next) => {
    try {
      const [rows] = await pool.execute(SELECT_PHOTOS);
      res.set('Cache-Control', 'no-store');
      res.json(rows.map(publicPhoto));
    } catch (error) {
      next(error);
    }
  });

  app.post('/api/admin/gallery', requireAuth, upload.single('image'), async (req, res, next) => {
    let uploaded;
    try {
      if (!req.file) throw new HttpError(400, 'Choose an image to upload.');
      if (!isCloudinaryConfigured) {
        throw new HttpError(500, 'Image storage is not configured. Add the CLOUDINARY_* values to .env and restart the API.');
      }

      const title = String(req.body.title || '').trim();
      const alt = String(req.body.alt || title).trim();
      const category = String(req.body.category || '');

      if (!title) throw new HttpError(400, 'Enter a title for the photo.');
      if (!CATEGORIES.includes(category)) throw new HttpError(400, 'Choose a valid category.');
      if (title.length > 160) throw new HttpError(400, 'The title can be at most 160 characters.');
      if (alt.length > 255) throw new HttpError(400, 'The description can be at most 255 characters.');

      uploaded = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: 'st-decors/gallery', resource_type: 'image' },
          (error, result) => (error ? reject(error) : resolve(result))
        );
        stream.end(req.file.buffer);
      });

      const [result] = await pool.execute(
        'INSERT INTO gallery_photos (title, alt_text, category, image_url, public_id) VALUES (?, ?, ?, ?, ?)',
        [title, alt, category, uploaded.secure_url, uploaded.public_id]
      );

      res.status(201).json({
        id: String(result.insertId),
        title,
        alt,
        category,
        categoryLabel: categoryLabel(category),
        src: uploaded.secure_url,
      });
    } catch (error) {
      // Do not leave an orphan file in Cloudinary when the database step failed.
      if (uploaded?.public_id) {
        await cloudinary.uploader.destroy(uploaded.public_id).catch(() => {});
      }
      next(error);
    }
  });

  app.delete('/api/admin/gallery/:id', requireAuth, async (req, res, next) => {
    try {
      if (!/^\d+$/.test(req.params.id)) throw new HttpError(400, 'Invalid photo id.');

      const [rows] = await pool.execute('SELECT public_id FROM gallery_photos WHERE id = ?', [req.params.id]);
      if (!rows.length) throw new HttpError(404, 'Photo not found.');

      // The website must stop showing the photo even if Cloudinary is unreachable, so the
      // database row is removed regardless and a Cloudinary failure is only reported.
      let fileRemoved = true;
      try {
        await cloudinary.uploader.destroy(rows[0].public_id);
      } catch (error) {
        fileRemoved = false;
        console.error('Cloudinary delete failed:', error.message || error);
      }

      await pool.execute('DELETE FROM gallery_photos WHERE id = ?', [req.params.id]);
      res.json({
        message: fileRemoved
          ? 'Photo deleted.'
          : 'Photo removed from the website, but the image file could not be removed from Cloudinary.',
      });
    } catch (error) {
      next(error);
    }
  });

  // ---------- Fallbacks ----------
  app.use('/api', (req, res) => res.status(404).json({ message: 'Not found' }));

  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, next) => {
    let status = 500;
    let message = 'Something went wrong on the server.';

    if (err instanceof multer.MulterError) {
      status = 400;
      message =
        err.code === 'LIMIT_FILE_SIZE'
          ? `That image is too large. The maximum size is ${maxUploadMb} MB.`
          : `Upload error: ${err.message}`;
    } else if (err instanceof HttpError) {
      status = err.status;
      message = err.message;
    } else if (err?.http_code) {
      // Errors from Cloudinary are plain objects with an http_code.
      status = 502;
      message = `Image storage error: ${err.message}`;
    } else if (err?.type === 'entity.parse.failed') {
      status = 400;
      message = 'Invalid request body.';
    } else if (err?.code === 'ER_NO_SUCH_TABLE') {
      message = 'Database tables are missing. Restart the API (it creates them) or run server/sql/schema.sql.';
    } else if (['ECONNREFUSED', 'ENOTFOUND', 'ER_ACCESS_DENIED_ERROR', 'ER_BAD_DB_ERROR', 'PROTOCOL_CONNECTION_LOST'].includes(err?.code)) {
      status = 503;
      message = 'The API cannot reach the MySQL database. Check the DB_* values in .env and that MySQL is running.';
    }

    if (status >= 500) console.error(err);
    if (res.headersSent) return;
    res.status(status).json({ message });
  });

  return app;
}
