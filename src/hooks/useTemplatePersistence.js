import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { STORAGE_KEYS } from '../utils/constants';

export const useTemplatePersistence = () => {
  const template = useSelector((state) => state.ui.selectedTemplate);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TEMPLATE, template);
  }, [template]);
};
