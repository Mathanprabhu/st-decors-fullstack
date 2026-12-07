// Pure helpers for photos that come from the ST Decors API (no React, no browser APIs).

const DEFAULT_DEV_API = 'http://localhost:5000/api';

// Turns the VITE_API_URL value into a clean base URL.
// - strips quotes, spaces and trailing slashes
// - repairs the doubled "VITE_API_URL=VITE_API_URL=..." typo that an old .env.example contained
// - in development falls back to the local API so a missing .env can never silently hide uploads
export function resolveApiUrl(raw, isDev = false) {
  let url = String(raw ?? '').trim();
  url = url.replace(/^(VITE_API_URL\s*=\s*)+/i, '');
  url = url.replace(/^["']+|["']+$/g, '').trim();
  url = url.replace(/\/+$/, '');
  if (url) return url;
  return isDev ? DEFAULT_DEV_API : '';
}

const labelFromCategory = (category) =>
  String(category || '')
    .split('-')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

// Cloudinary can resize and compress on the fly. Uploads can be several MB, so the website asks
// for a web-sized, auto-format copy. If a URL is not a plain Cloudinary upload URL it is untouched.
export function optimizeImageUrl(url, width = 1600) {
  if (typeof url !== 'string') return url;
  const marker = '/image/upload/';
  const at = url.indexOf(marker);
  if (at === -1 || !/^https?:\/\/res\.cloudinary\.com\//.test(url)) return url;

  const rest = url.slice(at + marker.length);
  const firstSegment = rest.split('/')[0];
  // A plain upload URL continues with the version (v1712345678). Anything else already has transformations.
  if (!/^v\d+$/.test(firstSegment)) return url;

  return `${url.slice(0, at + marker.length)}f_auto,q_auto,c_limit,w_${width}/${rest}`;
}

// Shape used by the gallery cards and lightbox.
export function normalizePhoto(raw) {
  const category = String(raw?.category ?? '');
  const title = String(raw?.title ?? '').trim() || 'ST Decors setup';
  return {
    id: String(raw?.id),
    title,
    alt: String(raw?.alt ?? '').trim() || title,
    category,
    categoryLabel: raw?.categoryLabel || labelFromCategory(category),
    src: optimizeImageUrl(raw?.src),
    originalSrc: raw?.src,
    ratio: 'aspect-[4/5]',
  };
}

export function normalizePhotos(list) {
  if (!Array.isArray(list)) throw new Error('The photo API did not return a list.');
  return list.filter((photo) => photo && photo.id != null && typeof photo.src === 'string' && photo.src).map(normalizePhoto);
}

// Up to `count` photos for the home page: the newest photo of each category first, then the newest rest.
export function pickFeatured(photos, count = 4) {
  const picked = [];
  const seenCategories = new Set();
  for (const photo of photos) {
    if (picked.length >= count) return picked;
    if (!seenCategories.has(photo.category)) {
      seenCategories.add(photo.category);
      picked.push(photo);
    }
  }
  for (const photo of photos) {
    if (picked.length >= count) break;
    if (!picked.includes(photo)) picked.push(photo);
  }
  return picked;
}

export const photosSignature = (photos) => photos.map((photo) => `${photo.id}:${photo.src}`).join('|');
