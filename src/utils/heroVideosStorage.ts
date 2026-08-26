import { useState, useEffect } from 'react';
import { getPortfolioDB, STORES } from './portfolioDB';

export interface HeroVideoItem {
  id: string;
  slotNumber: string;
  title: string;
  tag: string;
  videoUrl: string;
  poster: string;
  filename?: string;
  updatedAt?: number;
}

export const DEFAULT_HERO_VIDEOS: HeroVideoItem[] = [
  {
    id: 'hero-video-1',
    slotNumber: '01',
    title: 'STING® × MERCEDES-AMG F1 COMMERCIAL',
    tag: '2D & COMMERCIALS',
    videoUrl: '/videos/sting-mercedes-amg-f1-video.mp4',
    poster: '/images/sting-mercedes-amg-f1-thumb.jpg',
    filename: 'sting-mercedes-amg-f1-video.mp4',
    updatedAt: Date.now(),
  },
  {
    id: 'hero-video-2',
    slotNumber: '02',
    title: 'PESHAWAR ZALMI YELLOWSTORM 2025',
    tag: 'VIDEO EDITING & HYPE',
    videoUrl: '/videos/peshawar-zalmi-yellowstorm-2025-video.mp4',
    poster: '/images/peshawar-zalmi-yellowstorm-2025-thumb.jpg',
    filename: 'peshawar-zalmi-yellowstorm-2025-video.mp4',
    updatedAt: Date.now(),
  },
  {
    id: 'hero-video-3',
    slotNumber: '03',
    title: 'HEC VIDEO 3 | THE FUTURE AI ANIMATION',
    tag: 'AI TECHNOLOGY',
    videoUrl: '/videos/hec-video-3-the-future-video.mp4',
    poster: '/images/hec-video-3-the-future-thumb.jpg',
    filename: 'hec-video-3-the-future-video.mp4',
    updatedAt: Date.now(),
  },
];

const HERO_VIDEOS_STORAGE_KEY = 'hero_showcase_videos_collection';

let cachedHeroVideos: HeroVideoItem[] = DEFAULT_HERO_VIDEOS;

export async function loadStoredHeroVideos(): Promise<HeroVideoItem[]> {
  try {
    const db = await getPortfolioDB();
    if (db.objectStoreNames.contains(STORES.PROJECT_VIDEOS)) {
      return new Promise((resolve) => {
        const tx = db.transaction(STORES.PROJECT_VIDEOS, 'readonly');
        const store = tx.objectStore(STORES.PROJECT_VIDEOS);
        const req = store.get(HERO_VIDEOS_STORAGE_KEY);
        req.onsuccess = () => {
          if (req.result && Array.isArray(req.result.videos) && req.result.videos.length > 0) {
            cachedHeroVideos = req.result.videos;
            resolve(cachedHeroVideos);
          } else {
            resolve(DEFAULT_HERO_VIDEOS);
          }
        };
        req.onerror = () => resolve(DEFAULT_HERO_VIDEOS);
      });
    }
    return DEFAULT_HERO_VIDEOS;
  } catch (err) {
    console.warn('Could not load hero videos from IndexedDB:', err);
    return DEFAULT_HERO_VIDEOS;
  }
}

export async function saveStoredHeroVideoSlot(
  slotIndex: number,
  updatedFields: Partial<HeroVideoItem>
): Promise<void> {
  const currentList = [...cachedHeroVideos];
  if (currentList[slotIndex]) {
    currentList[slotIndex] = {
      ...currentList[slotIndex],
      ...updatedFields,
      updatedAt: Date.now(),
    };
  }
  cachedHeroVideos = currentList;

  try {
    const db = await getPortfolioDB();
    if (db.objectStoreNames.contains(STORES.PROJECT_VIDEOS)) {
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORES.PROJECT_VIDEOS, 'readwrite');
        const store = tx.objectStore(STORES.PROJECT_VIDEOS);
        const req = store.put({
          projectId: HERO_VIDEOS_STORAGE_KEY,
          videos: currentList,
          updatedAt: Date.now(),
        });
        req.onsuccess = () => resolve();
        req.onerror = () => reject(req.error);
      });
    }
  } catch (err) {
    console.warn('Could not save hero video slot to DB:', err);
  } finally {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('hero-videos-changed', { detail: currentList }));
    }
  }
}

export async function resetStoredHeroVideos(): Promise<void> {
  cachedHeroVideos = DEFAULT_HERO_VIDEOS;
  try {
    const db = await getPortfolioDB();
    if (db.objectStoreNames.contains(STORES.PROJECT_VIDEOS)) {
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORES.PROJECT_VIDEOS, 'readwrite');
        const store = tx.objectStore(STORES.PROJECT_VIDEOS);
        const req = store.delete(HERO_VIDEOS_STORAGE_KEY);
        req.onsuccess = () => resolve();
        req.onerror = () => reject(req.error);
      });
    }
  } catch (err) {
    console.warn('Could not reset hero videos in DB:', err);
  } finally {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('hero-videos-changed', { detail: DEFAULT_HERO_VIDEOS }));
    }
  }
}

export function useHeroVideos(): {
  videos: HeroVideoItem[];
  updateVideoSlot: (slotIndex: number, fields: Partial<HeroVideoItem>) => Promise<void>;
  resetVideos: () => Promise<void>;
} {
  const [videos, setVideos] = useState<HeroVideoItem[]>(cachedHeroVideos);

  useEffect(() => {
    let isMounted = true;
    loadStoredHeroVideos().then((loaded) => {
      if (isMounted) {
        setVideos(loaded);
      }
    });

    const handleUpdate = (e: Event) => {
      const customEvent = e as CustomEvent<HeroVideoItem[]>;
      if (customEvent.detail && Array.isArray(customEvent.detail)) {
        setVideos(customEvent.detail);
      } else {
        setVideos(DEFAULT_HERO_VIDEOS);
      }
    };

    window.addEventListener('hero-videos-changed', handleUpdate);
    return () => {
      isMounted = false;
      window.removeEventListener('hero-videos-changed', handleUpdate);
    };
  }, []);

  return {
    videos,
    updateVideoSlot: async (slotIndex: number, fields: Partial<HeroVideoItem>) => {
      await saveStoredHeroVideoSlot(slotIndex, fields);
    },
    resetVideos: async () => {
      await resetStoredHeroVideos();
    },
  };
}
