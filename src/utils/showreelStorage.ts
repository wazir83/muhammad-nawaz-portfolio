import { useState, useEffect } from 'react';
import { getPortfolioDB, STORES } from './portfolioDB';

export interface ShowreelData {
  videoUrl: string;
  title: string;
  subtitle?: string;
  filename?: string;
  poster?: string;
  updatedAt?: number;
}

export const DEFAULT_SHOWREEL_VIDEO = '/videos/pakistan-digital-leap-2025-video.mp4';
export const DEFAULT_SHOWREEL_POSTER = '/images/indus-ai-week-2026-thumb.jpg';

const SHOWREEL_KEY = 'master_motion_showreel';

const DEFAULT_SHOWREEL: ShowreelData = {
  videoUrl: DEFAULT_SHOWREEL_VIDEO,
  title: 'MUHAMMAD NAWAZ // MASTER MOTION SHOWREEL (2026)',
  subtitle: 'Commercials • 2D Animation • Projection Mapping • Keynote Motion',
  poster: DEFAULT_SHOWREEL_POSTER,
  filename: 'pakistan-digital-leap-2025-video.mp4',
  updatedAt: Date.now(),
};

let cachedShowreel: ShowreelData = DEFAULT_SHOWREEL;

export async function loadStoredShowreel(): Promise<ShowreelData> {
  try {
    const db = await getPortfolioDB();
    if (db.objectStoreNames.contains(STORES.PROJECT_VIDEOS)) {
      return new Promise((resolve) => {
        const tx = db.transaction(STORES.PROJECT_VIDEOS, 'readonly');
        const store = tx.objectStore(STORES.PROJECT_VIDEOS);
        const req = store.get(SHOWREEL_KEY);
        req.onsuccess = () => {
          if (req.result && req.result.videoUrl) {
            cachedShowreel = {
              videoUrl: req.result.videoUrl,
              title: req.result.title || DEFAULT_SHOWREEL.title,
              subtitle: req.result.subtitle || DEFAULT_SHOWREEL.subtitle,
              filename: req.result.filename,
              poster: req.result.poster || DEFAULT_SHOWREEL_POSTER,
              updatedAt: req.result.updatedAt || Date.now(),
            };
            resolve(cachedShowreel);
          } else {
            resolve(DEFAULT_SHOWREEL);
          }
        };
        req.onerror = () => resolve(DEFAULT_SHOWREEL);
      });
    }
    return DEFAULT_SHOWREEL;
  } catch (err) {
    console.warn('Could not read showreel from DB:', err);
    return DEFAULT_SHOWREEL;
  }
}

export async function saveStoredShowreel(data: Partial<ShowreelData>): Promise<void> {
  const updated: ShowreelData = {
    ...cachedShowreel,
    ...data,
    updatedAt: Date.now(),
  };
  cachedShowreel = updated;

  try {
    const db = await getPortfolioDB();
    if (db.objectStoreNames.contains(STORES.PROJECT_VIDEOS)) {
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORES.PROJECT_VIDEOS, 'readwrite');
        const store = tx.objectStore(STORES.PROJECT_VIDEOS);
        const req = store.put({
          projectId: SHOWREEL_KEY,
          ...updated,
        });
        req.onsuccess = () => resolve();
        req.onerror = () => reject(req.error);
      });
    }
  } catch (err) {
    console.warn('Could not persist showreel to DB:', err);
  } finally {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('showreel-media-changed', { detail: updated }));
    }
  }
}

export async function clearStoredShowreel(): Promise<void> {
  cachedShowreel = DEFAULT_SHOWREEL;
  try {
    const db = await getPortfolioDB();
    if (db.objectStoreNames.contains(STORES.PROJECT_VIDEOS)) {
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORES.PROJECT_VIDEOS, 'readwrite');
        const store = tx.objectStore(STORES.PROJECT_VIDEOS);
        const req = store.delete(SHOWREEL_KEY);
        req.onsuccess = () => resolve();
        req.onerror = () => reject(req.error);
      });
    }
  } catch (err) {
    console.warn('Could not clear showreel from DB:', err);
  } finally {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('showreel-media-changed', { detail: DEFAULT_SHOWREEL }));
    }
  }
}

export function useShowreelMedia(): {
  showreel: ShowreelData;
  setVideoUrl: (url: string, filename?: string) => Promise<void>;
  resetShowreel: () => Promise<void>;
} {
  const [showreel, setShowreelState] = useState<ShowreelData>(cachedShowreel);

  useEffect(() => {
    let isMounted = true;
    loadStoredShowreel().then((data) => {
      if (isMounted) {
        setShowreelState(data);
      }
    });

    const handleUpdate = (e: Event) => {
      const customEvent = e as CustomEvent<ShowreelData>;
      if (customEvent.detail) {
        setShowreelState(customEvent.detail);
      } else {
        setShowreelState(DEFAULT_SHOWREEL);
      }
    };

    window.addEventListener('showreel-media-changed', handleUpdate);
    return () => {
      isMounted = false;
      window.removeEventListener('showreel-media-changed', handleUpdate);
    };
  }, []);

  return {
    showreel,
    setVideoUrl: async (url: string, filename?: string) => {
      await saveStoredShowreel({ videoUrl: url, filename });
    },
    resetShowreel: async () => {
      await clearStoredShowreel();
    },
  };
}
