// Unified IndexedDB manager for Muhammad Nawaz Portfolio
export const DB_NAME = 'nawaz_portfolio_db';
export const DB_VERSION = 4;

export const STORES = {
  PROFILE_PHOTO: 'profile_photo',
  PROJECT_VIDEOS: 'project_videos',
  PROJECT_IMAGES: 'project_images',
} as const;

let dbPromise: Promise<IDBDatabase> | null = null;

export function getPortfolioDB(): Promise<IDBDatabase> {
  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB is not supported in this environment'));
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event: IDBVersionChangeEvent) => {
      const db = request.result;

      // Ensure profile_photo store exists
      if (!db.objectStoreNames.contains(STORES.PROFILE_PHOTO)) {
        db.createObjectStore(STORES.PROFILE_PHOTO);
      }

      // Ensure project_videos store exists
      if (!db.objectStoreNames.contains(STORES.PROJECT_VIDEOS)) {
        db.createObjectStore(STORES.PROJECT_VIDEOS, { keyPath: 'projectId' });
      }

      // Ensure project_images store exists
      if (!db.objectStoreNames.contains(STORES.PROJECT_IMAGES)) {
        db.createObjectStore(STORES.PROJECT_IMAGES, { keyPath: 'projectId' });
      }
    };

    request.onsuccess = () => {
      const db = request.result;
      db.onversionchange = () => {
        db.close();
        dbPromise = null;
      };
      resolve(db);
    };

    request.onerror = () => {
      dbPromise = null;
      reject(request.error);
    };

    request.onblocked = () => {
      console.warn('IndexedDB database upgrade blocked. Please close other tabs of this app.');
    };
  });

  return dbPromise;
}
