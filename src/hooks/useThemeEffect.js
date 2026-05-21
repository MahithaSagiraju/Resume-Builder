import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { STORAGE_KEYS } from '../utils/constants';

export const useThemeEffect = () => {
  const mode = useSelector((state) => state.theme.mode);

  useEffect(() => {
    const root = document.documentElement;
    if (mode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem(STORAGE_KEYS.THEME, mode);
  }, [mode]);
};
