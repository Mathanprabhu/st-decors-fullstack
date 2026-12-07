import { useEffect, useState } from 'react';
import { API_URL } from '../config/api';
import { GALLERY } from '../data/gallery';
import { normalizePhotos, photosSignature } from '../lib/photos';

// status:
//   'loading'  - waiting for the first answer from the API
//   'ready'    - photos come from the API (the list may be empty)
//   'fallback' - no API configured, or it could not be reached: built-in sample photos are shown
let cachedPhotos = null; // last good answer, so moving between pages does not flash a loader

async function fetchPhotos(signal) {
  const response = await fetch(`${API_URL}/gallery`, {
    signal,
    cache: 'no-store',
    headers: { Accept: 'application/json' },
  });
  if (!response.ok) throw new Error(`The photo API answered ${response.status}.`);
  return normalizePhotos(await response.json());
}

export default function useGalleryPhotos() {
  const [state, setState] = useState(() => {
    if (!API_URL) return { status: 'fallback', photos: GALLERY, error: null };
    if (cachedPhotos) return { status: 'ready', photos: cachedPhotos, error: null };
    return { status: 'loading', photos: [], error: null };
  });

  useEffect(() => {
    if (!API_URL) return undefined;

    let controller = new AbortController();

    const refresh = async () => {
      controller.abort();
      controller = new AbortController();
      const { signal } = controller;
      try {
        const photos = await fetchPhotos(signal);
        if (signal.aborted) return;
        cachedPhotos = photos;
        setState((current) =>
          current.status === 'ready' && photosSignature(current.photos) === photosSignature(photos)
            ? current // nothing changed: do not re-render or disturb an open lightbox
            : { status: 'ready', photos, error: null }
        );
      } catch (error) {
        if (signal.aborted) return;
        console.warn(`[ST Decors] Could not load photos from ${API_URL}/gallery:`, error.message);
        // Keep whatever is already on screen; only fall back to samples if nothing was ever loaded.
        setState((current) =>
          current.status === 'ready' ? current : { status: 'fallback', photos: GALLERY, error: error.message }
        );
      }
    };

    refresh();

    // Photos uploaded in the admin while this tab was open appear when the visitor comes back to it.
    const onVisible = () => {
      if (document.visibilityState === 'visible') refresh();
    };
    document.addEventListener('visibilitychange', onVisible);

    return () => {
      controller.abort();
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, []);

  return state;
}
