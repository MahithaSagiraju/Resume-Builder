import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { STORAGE_KEYS } from '../utils/constants';
import { setLastSaved, setSaving } from '../store/uiSlice';

export const useAutoSave = () => {
  const resume = useSelector((state) => state.resume);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setSaving(true));
    const timer = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEYS.RESUME, JSON.stringify(resume));
        dispatch(setLastSaved(new Date().toISOString()));
      } catch (e) {
        console.error('Failed to save resume', e);
        dispatch(setSaving(false));
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [resume, dispatch]);
};
