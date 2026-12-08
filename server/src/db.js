import './env.js';
import mysql from 'mysql2/promise';

export const DB_NAME = (process.env.DB_NAME || 'st_decors').trim();

const useSsl = String(process.env.DB_SSL || '').toLowerCase() === 'true';

const connectionOptions = {
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  charset: 'utf8mb4',
  // Managed MySQL hosts (Aiven, TiDB, PlanetScale, ...) usually require TLS: set DB_SSL=true.
  ssl: useSsl
    ? { rejectUnauthorized: String(process.env.DB_SSL_REJECT_UNAUTHORIZED || 'true').toLowerCase() !== 'false' }
    : undefined,
};
console.log(
  'MySQL connection target:',
  connectionOptions.host,
  connectionOptions.port
);

export const pool = mysql.createPool({
  ...connectionOptions,
  database: DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  enableKeepAlive: true,
});

const ADMINS_TABLE = `
CREATE TABLE IF NOT EXISTS admins (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(190) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)`;

const GALLERY_TABLE = `
CREATE TABLE IF NOT EXISTS gallery_photos (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(160) NOT NULL,
  alt_text VARCHAR(255) NOT NULL,
  category ENUM('wedding','reception','engagement','birthday','baby-shower') NOT NULL,
  image_url TEXT NOT NULL,
  public_id VARCHAR(255) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_gallery_category_created (category, created_at)
)`;

// Creates the database (if the MySQL user is allowed to) and both tables. Safe to run every start.
export async function ensureSchema() {
  if (!/^[A-Za-z0-9_]+$/.test(DB_NAME)) {
    throw new Error('DB_NAME may only contain letters, numbers and underscores.');
  }

  const connection = await mysql.createConnection(connectionOptions);
  try {
    await connection.query(
      `CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    );
  } catch (error) {
    // Hosted databases often forbid CREATE DATABASE because the database already exists.
    console.warn(`Could not create database "${DB_NAME}" (${error.code}); assuming it already exists.`);
  } finally {
    await connection.end();
  }

  await pool.query(ADMINS_TABLE);
  await pool.query(GALLERY_TABLE);
}
