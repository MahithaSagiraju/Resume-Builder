import { STORAGE_KEYS } from './constants';
import { defaultResumeData } from './defaultResumeData';

export const loadResumeFromStorage = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.RESUME);
    if (!raw) return defaultResumeData;
    const parsed = JSON.parse(raw);
    return { ...defaultResumeData, ...parsed };
  } catch {
    return defaultResumeData;
  }
};

export const loadThemeFromStorage = () => {
  const stored = localStorage.getItem(STORAGE_KEYS.THEME);
  if (stored === 'dark' || stored === 'light') return stored;
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
};

export const loadTemplateFromStorage = () => {
  const stored = localStorage.getItem(STORAGE_KEYS.TEMPLATE);
  return stored || 'modern';
};
