import './env.js';
import bcrypt from 'bcryptjs';
import { pool, ensureSchema } from './db.js';

const email = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD || '';

if (!email || password.length < 12) {
  console.error('Set ADMIN_EMAIL and an ADMIN_PASSWORD of at least 12 characters in .env');
  process.exit(1);
}

try {
  await ensureSchema();
  const hash = await bcrypt.hash(password, 12);

  await pool.execute(
    'INSERT INTO admins(email, password_hash) VALUES(?, ?) ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash)',
    [email, hash]
  );

  console.log(`Admin account ready: ${email}`);
} catch (error) {
  console.error('Admin creation failed:', error.code ? `${error.code} - ${error.message}` : error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
