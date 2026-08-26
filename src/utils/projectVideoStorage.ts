// IndexedDB helper for storing and retrieving user-uploaded project video files locally
import { getPortfolioDB, STORES } from './portfolioDB';

export async function saveProjectVideoBlob(projectId: string, blob: Blob): Promise<void> {
  try {
    const db = await getPortfolioDB();
    if (!db.objectStoreNames.contains(STORES.PROJECT_VIDEOS)) {
      console.warn('Store project_videos not ready yet');
      return;
    }
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORES.PROJECT_VIDEOS, 'readwrite');
      const store = tx.objectStore(STORES.PROJECT_VIDEOS);
      const request = store.put({ projectId, blob, updatedAt: Date.now() });
      request.onsuccess = () => {
        window.dispatchEvent(new CustomEvent('project-video-updated', { detail: { projectId } }));
        resolve();
      };
      request.onerror = () => reject(request.error);
    });
  } catch (err) {
    console.error('Failed to save project video blob', err);
  }
}

export async function getProjectVideoBlob(projectId: string): Promise<Blob | null> {
  try {
    const db = await getPortfolioDB();
    if (!db.objectStoreNames.contains(STORES.PROJECT_VIDEOS)) {
      return null;
    }
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORES.PROJECT_VIDEOS, 'readonly');
      const store = tx.objectStore(STORES.PROJECT_VIDEOS);
      const request = store.get(projectId);
      request.onsuccess = () => {
        if (request.result && request.result.blob) {
          resolve(request.result.blob);
        } else {
          resolve(null);
        }
      };
      request.onerror = () => reject(request.error);
    });
  } catch (err) {
    console.error('Failed to get project video blob', err);
    return null;
  }
}

export async function clearProjectVideo(projectId: string): Promise<void> {
  try {
    const db = await getPortfolioDB();
    if (!db.objectStoreNames.contains(STORES.PROJECT_VIDEOS)) {
      return;
    }
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORES.PROJECT_VIDEOS, 'readwrite');
      const store = tx.objectStore(STORES.PROJECT_VIDEOS);
      const request = store.delete(projectId);
      request.onsuccess = () => {
        window.dispatchEvent(new CustomEvent('project-video-updated', { detail: { projectId } }));
        resolve();
      };
      request.onerror = () => reject(request.error);
    });
  } catch (err) {
    console.error('Failed to clear project video', err);
  }
}
