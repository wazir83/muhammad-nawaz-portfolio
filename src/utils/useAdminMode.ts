import { useState, useEffect } from 'react';

const ADMIN_STORAGE_KEY = 'portfolio_owner_admin_mode';

export function useAdminMode() {
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    // Check localStorage or URL query param "?admin=true" or "?key=wazir"
    const params = new URLSearchParams(window.location.search);
    if (params.get('admin') === 'true' || params.get('key') === 'wazir') {
      localStorage.setItem(ADMIN_STORAGE_KEY, 'true');
      return true;
    }
    return localStorage.getItem(ADMIN_STORAGE_KEY) === 'true';
  });

  useEffect(() => {
    const handleAdminToggle = (e: KeyboardEvent) => {
      // Secret keyboard shortcut: Shift + Alt + A (or Option + Shift + A on Mac)
      if (e.shiftKey && e.altKey && (e.key === 'A' || e.key === 'a')) {
        setIsAdmin((prev) => {
          const next = !prev;
          if (next) {
            localStorage.setItem(ADMIN_STORAGE_KEY, 'true');
          } else {
            localStorage.removeItem(ADMIN_STORAGE_KEY);
          }
          return next;
        });
      }
    };

    window.addEventListener('keydown', handleAdminToggle);
    return () => window.removeEventListener('keydown', handleAdminToggle);
  }, []);

  const toggleAdmin = () => {
    setIsAdmin((prev) => {
      const next = !prev;
      if (next) {
        localStorage.setItem(ADMIN_STORAGE_KEY, 'true');
      } else {
        localStorage.removeItem(ADMIN_STORAGE_KEY);
      }
      return next;
    });
  };

  return { isAdmin, toggleAdmin };
}
