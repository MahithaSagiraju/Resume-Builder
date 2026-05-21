import { configureStore } from '@reduxjs/toolkit';
import resumeReducer from './resumeSlice';
import themeReducer from './themeSlice';
import uiReducer from './uiSlice';

export const store = configureStore({
  reducer: {
    resume: resumeReducer,
    theme: themeReducer,
    ui: uiReducer,
  },
});
