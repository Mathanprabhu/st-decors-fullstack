import { useCallback, useEffect, useState } from 'react';
import { Upload, Trash2, LogOut, Image as ImageIcon, Images } from 'lucide-react';

// Base URL of the API. Tolerates quotes, trailing slashes and the old doubled "VITE_API_URL=" typo.
const API =
  String(import.meta.env.VITE_API_URL || '')
    .trim()
    .replace(/^(VITE_API_URL\s*=\s*)+/i, '')
    .replace(/^["']+|["']+$/g, '')
    .replace(/\/+$/, '') || 'http://localhost:5000/api';

// Optional link to the public website gallery, shown after a successful upload.
const SHOWCASE_URL = String(import.meta.env.VITE_SHOWCASE_URL || (import.meta.env.DEV ? 'http://localhost:5173' : ''))
  .trim()
  .replace(/\/+$/, '');

const MAX_UPLOAD_MB = 8;
const TOKEN_KEY = 'st_admin_token';
const CATEGORIES = [
  ['wedding', 'Wedding'],
  ['reception', 'Reception'],
  ['engagement', 'Engagement'],
  ['birthday', 'Birthday'],
  ['baby-shower', 'Baby Shower'],
];

class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

// fetch() wrapper that always returns parsed JSON or throws an Error with a readable message.
async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API}${path}`, options);
  } catch {
    throw new ApiError(`Cannot reach the API at ${API}. Make sure the server is running (npm run dev:server).`, 0);
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    // The body was empty or not JSON (for example an HTML error page from a proxy).
  }

  if (!response.ok) {
    throw new ApiError(data?.message || `The server answered with an error (${response.status}).`, response.status);
  }
  return data;
}

export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) || '');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [photos, setPhotos] = useState([]);
  const [title, setTitle] = useState('');
  const [alt, setAlt] = useState('');
  const [category, setCategory] = useState('wedding');
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [published, setPublished] = useState(false);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setToken('');
    setPhotos([]);
  }, []);

  // Runs a request that needs the admin token; an expired token sends the owner back to the login form.
  const authed = useCallback(
    async (path, options = {}) => {
      try {
        return await request(path, { ...options, headers: { ...options.headers, Authorization: `Bearer ${token}` } });
      } catch (error) {
        if (error.status === 401) {
          logout();
          setMessage('Your session expired. Please sign in again.');
        }
        throw error;
      }
    },
    [token, logout]
  );

  const load = useCallback(async () => {
    try {
      setPhotos(await authed('/admin/gallery'));
    } catch (error) {
      if (error.status !== 401) setMessage(error.message);
    }
  }, [authed]);

  useEffect(() => {
    if (token) load();
  }, [token, load]);

  async function login(event) {
    event.preventDefault();
    setBusy(true);
    setMessage('');
    try {
      const data = await request('/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      localStorage.setItem(TOKEN_KEY, data.token);
      setPassword('');
      setToken(data.token);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  function chooseFile(event) {
    const chosen = event.target.files?.[0] || null;
    if (chosen && chosen.size > MAX_UPLOAD_MB * 1024 * 1024) {
      setMessage(`That image is ${(chosen.size / 1024 / 1024).toFixed(1)} MB. Please choose one under ${MAX_UPLOAD_MB} MB.`);
      event.target.value = '';
      setFile(null);
      return;
    }
    setMessage('');
    setFile(chosen);
  }

  async function publish(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!file) return setMessage('Please select an image.');

    setBusy(true);
    setMessage('');
    setPublished(false);

    const body = new FormData();
    body.append('image', file);
    body.append('title', title.trim());
    body.append('alt', (alt || title).trim());
    body.append('category', category);

    try {
      await authed('/admin/gallery', { method: 'POST', body });
      setTitle('');
      setAlt('');
      setFile(null);
      form.reset();
      await load();
      setPublished(true);
      setMessage('Photo published successfully.');
    } catch (error) {
      if (error.status !== 401) setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  async function remove(id) {
    if (!window.confirm('Delete this photo from the public gallery?')) return;
    setPublished(false);
    try {
      const data = await authed(`/admin/gallery/${id}`, { method: 'DELETE' });
      await load();
      setMessage(data?.message || 'Photo deleted.');
    } catch (error) {
      if (error.status !== 401) setMessage(error.message);
    }
  }

  if (!token) {
    return (
      <main className="login-wrap">
        <form className="login card" onSubmit={login}>
          <div className="brand">
            ST <span>DECORS</span>
          </div>
          <p className="eyebrow">OWNER ACCESS</p>
          <h1>Admin login</h1>
          <label>
            Email
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" required />
          </label>
          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </label>
          {message && <p className="notice">{message}</p>}
          <button className="primary" disabled={busy}>
            {busy ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
      </main>
    );
  }

  return (
    <main className="shell">
      <header>
        <div>
          <div className="brand">
            ST <span>DECORS</span>
          </div>
          <p className="muted">Gallery management</p>
        </div>
        <button className="logout" onClick={logout}>
          <LogOut size={17} /> Logout
        </button>
      </header>

      <section className="welcome">
        <div>
          <p className="eyebrow">CONTENT MANAGER</p>
          <h1>Manage your gallery</h1>
          <p className="muted">Upload event photos and publish them to your showcase website.</p>
        </div>
        <div className="stat">
          <Images />
          <strong>{photos.length}</strong>
          <span>Published photos</span>
        </div>
      </section>

      {message && (
        <p className="notice">
          {message}
          {published && SHOWCASE_URL && (
            <>
              {' '}
              <a href={`${SHOWCASE_URL}/gallery`} target="_blank" rel="noreferrer">
                View it on the website
              </a>
            </>
          )}
        </p>
      )}

      <section className="layout">
        <form className="card upload" onSubmit={publish}>
          <h2>
            <Upload size={20} /> Publish a photo
          </h2>
          <label>
            Photo title
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Floral wedding stage"
              required
              maxLength={160}
            />
          </label>
          <label>
            Image description (optional)
            <input
              value={alt}
              onChange={(e) => setAlt(e.target.value)}
              placeholder="Describe the decoration"
              maxLength={255}
            />
          </label>
          <label>
            Category
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              {CATEGORIES.map(([value, label]) => (
                <option value={value} key={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label className="file">
            <ImageIcon size={22} />
            <span>{file ? file.name : `Choose JPG, PNG or WEBP (max ${MAX_UPLOAD_MB} MB)`}</span>
            <input type="file" accept="image/jpeg,image/png,image/webp" onChange={chooseFile} required />
          </label>
          <button className="primary" disabled={busy}>
            {busy ? 'Please wait…' : 'Publish photo'}
          </button>
        </form>

        <section className="card gallery">
          <div className="gallery-head">
            <h2>Published photos</h2>
            <button className="refresh" onClick={load}>
              Refresh
            </button>
          </div>
          {photos.length === 0 ? (
            <div className="empty">
              <Images size={35} />
              <p>No photos published yet.</p>
            </div>
          ) : (
            <div className="photo-grid">
              {photos.map((photo) => (
                <article className="photo" key={photo.id}>
                  <img src={photo.src} alt={photo.alt} loading="lazy" />
                  <div>
                    <strong>{photo.title}</strong>
                    <small>{CATEGORIES.find(([value]) => value === photo.category)?.[1]}</small>
                    <button className="delete" onClick={() => remove(photo.id)} aria-label={`Delete ${photo.title}`}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </section>

      <footer>ST Decors · Admin dashboard</footer>
    </main>
  );
}
