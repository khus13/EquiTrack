import { useState } from 'react';

export function useViewMode(key, fallback = 'grid') {
  const [view, setView] = useState(() => {
    try {
      const saved = window.localStorage.getItem(`equitrack-view:${key}`);
      return saved === 'grid' || saved === 'list' ? saved : fallback;
    } catch {
      return fallback;
    }
  });

  const changeView = (next) => {
    setView(next);
    try {
      window.localStorage.setItem(`equitrack-view:${key}`, next);
    } catch {
      // The selected view remains active for this page even if storage is unavailable.
    }
  };

  return [view, changeView];
}
