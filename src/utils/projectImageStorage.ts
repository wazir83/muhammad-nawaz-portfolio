import { useState, useEffect } from 'react';
import { getPortfolioDB, STORES } from './portfolioDB';

export interface ProjectCustomImageRecord {
  projectId: string;
  customThumbnail?: string;
  customFrames: string[];
  updatedAt: number;
}

// In-memory cache for ultra-fast synchronous lookup
const imageMemoryCache: Record<string, ProjectCustomImageRecord> = {};

export async function loadAllProjectImagesFromDB(): Promise<Record<string, ProjectCustomImageRecord>> {
  try {
    const db = await getPortfolioDB();
    if (!db.objectStoreNames.contains(STORES.PROJECT_IMAGES)) {
      return imageMemoryCache;
    }

    return new Promise((resolve) => {
      const tx = db.transaction(STORES.PROJECT_IMAGES, 'readonly');
      const store = tx.objectStore(STORES.PROJECT_IMAGES);
      const request = store.getAll();

      request.onsuccess = () => {
        const records = (request.result || []) as ProjectCustomImageRecord[];
        records.forEach((r) => {
          if (r && r.projectId) {
            imageMemoryCache[r.projectId] = r;
          }
        });
        resolve({ ...imageMemoryCache });
      };

      request.onerror = () => {
        resolve({ ...imageMemoryCache });
      };
    });
  } catch (err) {
    console.warn('Could not load project images from IndexedDB:', err);
    return { ...imageMemoryCache };
  }
}

export async function addProjectCustomFrame(projectId: string, dataUrl: string, setAsThumbnail: boolean = false): Promise<void> {
  const existing = imageMemoryCache[projectId] || {
    projectId,
    customFrames: [],
    updatedAt: Date.now(),
  };

  const updatedFrames = [dataUrl, ...(existing.customFrames || [])];
  const updatedThumbnail = setAsThumbnail ? dataUrl : (existing.customThumbnail || dataUrl);

  const updatedRecord: ProjectCustomImageRecord = {
    projectId,
    customThumbnail: updatedThumbnail,
    customFrames: updatedFrames,
    updatedAt: Date.now(),
  };

  imageMemoryCache[projectId] = updatedRecord;

  try {
    const db = await getPortfolioDB();
    if (db.objectStoreNames.contains(STORES.PROJECT_IMAGES)) {
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORES.PROJECT_IMAGES, 'readwrite');
        const store = tx.objectStore(STORES.PROJECT_IMAGES);
        const request = store.put(updatedRecord);
        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
      });
    }
  } catch (err) {
    console.error('Failed to save custom frame to IndexedDB:', err);
  } finally {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('project-images-updated', { detail: { projectId } }));
    }
  }
}

export async function setProjectCustomThumbnail(projectId: string, dataUrl: string): Promise<void> {
  const existing = imageMemoryCache[projectId] || {
    projectId,
    customFrames: [],
    updatedAt: Date.now(),
  };

  const updatedRecord: ProjectCustomImageRecord = {
    ...existing,
    customThumbnail: dataUrl,
    updatedAt: Date.now(),
  };

  imageMemoryCache[projectId] = updatedRecord;

  try {
    const db = await getPortfolioDB();
    if (db.objectStoreNames.contains(STORES.PROJECT_IMAGES)) {
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORES.PROJECT_IMAGES, 'readwrite');
        const store = tx.objectStore(STORES.PROJECT_IMAGES);
        const request = store.put(updatedRecord);
        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
      });
    }
  } catch (err) {
    console.error('Failed to set custom thumbnail in IndexedDB:', err);
  } finally {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('project-images-updated', { detail: { projectId } }));
    }
  }
}

export async function removeProjectCustomFrame(projectId: string, frameDataUrl: string): Promise<void> {
  const existing = imageMemoryCache[projectId];
  if (!existing) return;

  const newFrames = (existing.customFrames || []).filter((f) => f !== frameDataUrl);
  let newThumbnail = existing.customThumbnail;
  if (newThumbnail === frameDataUrl) {
    newThumbnail = newFrames[0] || undefined;
  }

  const updatedRecord: ProjectCustomImageRecord = {
    ...existing,
    customThumbnail: newThumbnail,
    customFrames: newFrames,
    updatedAt: Date.now(),
  };

  imageMemoryCache[projectId] = updatedRecord;

  try {
    const db = await getPortfolioDB();
    if (db.objectStoreNames.contains(STORES.PROJECT_IMAGES)) {
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORES.PROJECT_IMAGES, 'readwrite');
        const store = tx.objectStore(STORES.PROJECT_IMAGES);
        const req = newFrames.length === 0 && !newThumbnail
          ? store.delete(projectId)
          : store.put(updatedRecord);
        req.onsuccess = () => resolve();
        req.onerror = () => reject(req.error);
      });
    }
  } catch (err) {
    console.error('Failed to remove frame in IndexedDB:', err);
  } finally {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('project-images-updated', { detail: { projectId } }));
    }
  }
}

export async function resetProjectCustomImages(projectId: string): Promise<void> {
  delete imageMemoryCache[projectId];

  try {
    const db = await getPortfolioDB();
    if (db.objectStoreNames.contains(STORES.PROJECT_IMAGES)) {
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORES.PROJECT_IMAGES, 'readwrite');
        const store = tx.objectStore(STORES.PROJECT_IMAGES);
        const request = store.delete(projectId);
        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
      });
    }
  } catch (err) {
    console.error('Failed to reset project images in IndexedDB:', err);
  } finally {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('project-images-updated', { detail: { projectId } }));
    }
  }
}

export function useProjectCustomImages(projectId?: string): {
  customThumbnail?: string;
  customFrames: string[];
  allProjectImages: Record<string, ProjectCustomImageRecord>;
  addFrame: (dataUrl: string, asThumbnail?: boolean) => Promise<void>;
  setThumbnail: (dataUrl: string) => Promise<void>;
  removeFrame: (dataUrl: string) => Promise<void>;
  resetImages: () => Promise<void>;
} {
  const [allImages, setAllImages] = useState<Record<string, ProjectCustomImageRecord>>({ ...imageMemoryCache });

  useEffect(() => {
    let isMounted = true;

    loadAllProjectImagesFromDB().then((data) => {
      if (isMounted) {
        setAllImages({ ...data });
      }
    });

    const handleUpdate = () => {
      setAllImages({ ...imageMemoryCache });
    };

    window.addEventListener('project-images-updated', handleUpdate);
    return () => {
      isMounted = false;
      window.removeEventListener('project-images-updated', handleUpdate);
    };
  }, []);

  const currentRecord = projectId ? allImages[projectId] : undefined;

  return {
    customThumbnail: currentRecord?.customThumbnail,
    customFrames: currentRecord?.customFrames || [],
    allProjectImages: allImages,
    addFrame: async (dataUrl: string, asThumbnail: boolean = false) => {
      if (!projectId) return;
      await addProjectCustomFrame(projectId, dataUrl, asThumbnail);
    },
    setThumbnail: async (dataUrl: string) => {
      if (!projectId) return;
      await setProjectCustomThumbnail(projectId, dataUrl);
    },
    removeFrame: async (dataUrl: string) => {
      if (!projectId) return;
      await removeProjectCustomFrame(projectId, dataUrl);
    },
    resetImages: async () => {
      if (!projectId) return;
      await resetProjectCustomImages(projectId);
    },
  };
}
