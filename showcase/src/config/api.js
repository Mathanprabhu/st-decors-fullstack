import { resolveApiUrl } from '../lib/photos';

// Base URL of the ST Decors API, e.g. http://localhost:5000/api (set VITE_API_URL in showcase/.env).
// Empty string = no API configured, so the built-in sample photos are shown.
export const API_URL = resolveApiUrl(import.meta.env.VITE_API_URL, import.meta.env.DEV);
