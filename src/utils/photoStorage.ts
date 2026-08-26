import { useState, useEffect } from 'react';
import { getPortfolioDB, STORES } from './portfolioDB';

export const DEFAULT_PROFILE_IMAGE = '/images/profile-picture.png';
// Cinematic motion designer demo reel for realistic preview
export const DEFAULT_PROFILE_VIDEO = '/videos/profile-video.mp4';

const MEDIA_KEY = 'user_profile_media_v2';
const LEGACY_PHOTO_KEY = 'user_portrait';

export interface ProfileMediaData {
  url: string;
  type: 'video' | 'image';
  thumbnail?: string;
  filename?: string;
  updatedAt?: number;
}

const DEFAULT_MEDIA: ProfileMediaData = {
  url: DEFAULT_PROFILE_VIDEO,
  type: 'video',
  thumbnail: DEFAULT_PROFILE_IMAGE,
  filename: 'profile-video.mp4',
  updatedAt: Date.now(),
};

// In-memory cache for instantaneous first-paint rendering
let cachedMedia: ProfileMediaData = DEFAULT_MEDIA;

export async function loadStoredProfileMedia(): Promise<ProfileMediaData> {
  try {
    const db = await getPortfolioDB();
    if (!db.objectStoreNames.contains(STORES.PROFILE_PHOTO)) {
      return DEFAULT_MEDIA;
    }
    return new Promise((resolve) => {
      const tx = db.transaction(STORES.PROFILE_PHOTO, 'readonly');
      const store = tx.objectStore(STORES.PROFILE_PHOTO);
      
      const req = store.get(MEDIA_KEY);
      req.onsuccess = () => {
        if (req.result && typeof req.result === 'object' && req.result.url) {
          cachedMedia = req.result as ProfileMediaData;
          if (!cachedMedia.thumbnail || cachedMedia.thumbnail === '/images/hec-video-3-the-future-thumb.jpg' || cachedMedia.thumbnail.includes('unsplash')) {
            cachedMedia.thumbnail = DEFAULT_PROFILE_IMAGE;
          }
          resolve(cachedMedia);
        } else {
          // Check fallback legacy photo key
          const legacyReq = store.get(LEGACY_PHOTO_KEY);
          legacyReq.onsuccess = () => {
            if (legacyReq.result && typeof legacyReq.result === 'string') {
              const isVideo = legacyReq.result.startsWith('data:video') || /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(legacyReq.result);
              cachedMedia = {
                url: legacyReq.result,
                type: isVideo ? 'video' : 'image',
                thumbnail: isVideo ? DEFAULT_PROFILE_IMAGE : legacyReq.result,
                updatedAt: Date.now(),
              };
              resolve(cachedMedia);
            } else {
              resolve(DEFAULT_MEDIA);
            }
          };
          legacyReq.onerror = () => resolve(DEFAULT_MEDIA);
        }
      };
      req.onerror = () => resolve(DEFAULT_MEDIA);
    });
  } catch (err) {
    console.warn('Could not read profile media from IndexedDB:', err);
    return DEFAULT_MEDIA;
  }
}

export function getStoredProfileMedia(): ProfileMediaData {
  return cachedMedia;
}

export async function saveStoredProfileMedia(data: ProfileMediaData): Promise<void> {
  cachedMedia = data;
  try {
    const db = await getPortfolioDB();
    if (db.objectStoreNames.contains(STORES.PROFILE_PHOTO)) {
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORES.PROFILE_PHOTO, 'readwrite');
        const store = tx.objectStore(STORES.PROFILE_PHOTO);
        const req = store.put(data, MEDIA_KEY);
        req.onsuccess = () => resolve();
        req.onerror = () => reject(req.error);
      });
    }
  } catch (err) {
    console.warn('Could not persist profile media to IndexedDB:', err);
  } finally {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('profile-media-changed', { detail: data }));
      // Dispatch legacy event for backward compatibility
      window.dispatchEvent(new CustomEvent('profile-photo-changed', { detail: { dataUrl: data.url } }));
    }
  }
}

export async function clearStoredProfileMedia(): Promise<void> {
  cachedMedia = DEFAULT_MEDIA;
  try {
    const db = await getPortfolioDB();
    if (db.objectStoreNames.contains(STORES.PROFILE_PHOTO)) {
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORES.PROFILE_PHOTO, 'readwrite');
        const store = tx.objectStore(STORES.PROFILE_PHOTO);
        const req = store.delete(MEDIA_KEY);
        req.onsuccess = () => resolve();
        req.onerror = () => reject(req.error);
      });
    }
  } catch (err) {
    console.warn('Could not clear profile media from IndexedDB:', err);
  } finally {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('profile-media-changed', { detail: DEFAULT_MEDIA }));
      window.dispatchEvent(new CustomEvent('profile-photo-changed', { detail: { dataUrl: DEFAULT_MEDIA.url } }));
    }
  }
}

export function useProfileMedia(): {
  media: ProfileMediaData;
  setMedia: (data: ProfileMediaData) => void;
  setVideoUrl: (url: string, filename?: string) => void;
  setPhotoUrl: (url: string) => void;
  resetMedia: () => void;
} {
  const [media, setMediaState] = useState<ProfileMediaData>(cachedMedia);

  useEffect(() => {
    let isMounted = true;
    loadStoredProfileMedia().then((stored) => {
      if (isMounted) {
        setMediaState(stored);
      }
    });

    const handleUpdate = (e: Event) => {
      const customEvent = e as CustomEvent<ProfileMediaData>;
      if (customEvent.detail && customEvent.detail.url) {
        setMediaState(customEvent.detail);
      } else {
        setMediaState(DEFAULT_MEDIA);
      }
    };

    window.addEventListener('profile-media-changed', handleUpdate);
    return () => {
      isMounted = false;
      window.removeEventListener('profile-media-changed', handleUpdate);
    };
  }, []);

  return {
    media,
    setMedia: (data: ProfileMediaData) => {
      setMediaState(data);
      saveStoredProfileMedia(data);
    },
    setVideoUrl: (url: string, filename?: string) => {
      const updated: ProfileMediaData = {
        url,
        type: 'video',
        thumbnail: media.thumbnail || DEFAULT_PROFILE_IMAGE,
        filename: filename || 'custom-profile-video.mp4',
        updatedAt: Date.now(),
      };
      setMediaState(updated);
      saveStoredProfileMedia(updated);
    },
    setPhotoUrl: (url: string) => {
      const updated: ProfileMediaData = {
        url,
        type: 'image',
        thumbnail: url,
        updatedAt: Date.now(),
      };
      setMediaState(updated);
      saveStoredProfileMedia(updated);
    },
    resetMedia: () => {
      setMediaState(DEFAULT_MEDIA);
      clearStoredProfileMedia();
    },
  };
}

// Backward compatibility hook
export function useProfilePhoto(): {
  photoUrl: string;
  setPhoto: (dataUrl: string) => void;
  resetPhoto: () => void;
} {
  const { media, setPhotoUrl, resetMedia } = useProfileMedia();
  return {
    photoUrl: media.type === 'image' ? media.url : (media.thumbnail || DEFAULT_PROFILE_IMAGE),
    setPhoto: setPhotoUrl,
    resetPhoto: resetMedia,
  };
}

