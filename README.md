# ST Decors – showcase website, admin dashboard and API

Three apps in one npm workspace:

| Folder | What it is | Local address |
|---|---|---|
| `showcase/` | Public website (React, Vite, Tailwind, Framer Motion) | http://localhost:5173 |
| `admin/` | Owner dashboard: log in, upload and delete gallery photos | http://localhost:5174 |
| `server/` | Express API. MySQL stores photo details and the admin login; Cloudinary stores the image files | http://localhost:5000 |

## 1. First-time setup

Requirements: Node.js 20+, MySQL 8+ (MySQL Server or XAMPP), a free Cloudinary account.

```bash
npm install
```

Create the project-root `.env` (copy `.env.example`) and fill in the MySQL, JWT, admin and Cloudinary values.
`showcase/.env` and `admin/.env` already contain `VITE_API_URL=http://localhost:5000/api`
(copy from the matching `.env.example` if they are missing).

Create the admin login (the API also creates the database and tables for you):

```bash
npm run create-admin
```

## 2. Run it (3 terminals, from the project root)

```bash
npm run dev:server     # API      -> check http://localhost:5000/api/health  (must show "db": true)
npm run dev:showcase   # website  -> http://localhost:5173
npm run dev:admin      # admin    -> http://localhost:5174
```

Sign in to the admin with `ADMIN_EMAIL` / `ADMIN_PASSWORD` from `.env`, upload a photo, then open
http://localhost:5173/gallery. The photo is there at once (also on the home page under "A Glimpse of Our Work").
If you uploaded while the website tab was already open, switch back to the tab or refresh.

## 3. A photo does not show on the website? Check in this order

1. `http://localhost:5000/api/gallery` in the browser: your photo must be listed. If not, the upload failed (read the red/yellow message in the admin) or the API points to a different database.
2. `http://localhost:5000/api/health` must say `"db": true`. If not, fix the `DB_*` values in `.env`.
3. `showcase/.env` must exist and contain `VITE_API_URL=http://localhost:5000/api` (one line, one `VITE_API_URL=`). **Restart `npm run dev:showcase` after changing any `.env`.**
4. In development the gallery page shows a yellow banner when the photo server cannot be reached, and the browser console (F12) prints the reason.
5. A photo is *not* shown if it was only added to `public/images` – the public gallery shows what is in the database (uploaded via the admin).

Behaviour to know: when the API is reachable, the gallery shows **only** photos from the database (an empty database shows "New event photos will appear here soon"). The built-in Pexels sample photos are used only when no API is configured or it cannot be reached.

## 4. Deploying

1. **Database**: a managed MySQL (Aiven, TiDB Cloud, Railway, ...). Set `DB_SSL=true` if the host requires TLS.
2. **API** (Render, Railway, Fly, ...): set every value from `.env.example` as a host environment variable, with `NODE_ENV=production`.
   `FRONTEND_ORIGINS` must list the exact deployed showcase and admin addresses, e.g. `https://stdecors.in,https://admin.stdecors.in`.
3. **Showcase** and **Admin**: two separate Vercel projects, root directory `showcase` and `admin`.
   Set `VITE_API_URL=https://YOUR-API-DOMAIN/api` in each project (admin may also set `VITE_SHOWCASE_URL`).
   Vite bakes this value in **at build time**, so redeploy after changing it.
4. Use HTTPS everywhere and back up the MySQL database and Cloudinary assets.

## Security notes

- `.env` holds secrets (MySQL password, JWT secret, Cloudinary secret, admin password). It is git-ignored: never commit or share it. If it was ever shared, rotate the Cloudinary API secret and change the admin password.
- Never put secrets in `showcase/.env` or `admin/.env` – everything there is visible in the browser.
- The admin password is stored as a bcrypt hash; login tokens expire after `JWT_EXPIRES_IN` (12h by default); login attempts are rate-limited.

## API

- `GET /api/health`
- `GET /api/gallery` (public)
- `POST /api/auth/login`
- `GET /api/admin/gallery` (admin token)
- `POST /api/admin/gallery` (admin token, multipart field `image` + `title`, `alt`, `category`)
- `DELETE /api/admin/gallery/:id` (admin token)

Categories: `wedding`, `reception`, `engagement`, `birthday`, `baby-shower`. Images: JPG/PNG/WEBP up to `MAX_UPLOAD_MB` (8).

## Website content

- `showcase/src/config/siteConfig.js` – WhatsApp number and message, taglines, navigation, logo
- `showcase/src/data/gallery.js` – built-in sample photos (used only when the API is unavailable)
- `showcase/src/data/services.js` – the five services
- `showcase/tailwind.config.js` – brand colours and fonts
