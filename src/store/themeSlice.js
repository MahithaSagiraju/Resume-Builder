import { createSlice } from '@reduxjs/toolkit';
import { loadThemeFromStorage } from '../utils/loadFromStorage';

const themeSlice = createSlice({
  name: 'theme',
  initialState: { mode: loadThemeFromStorage() },
  reducers: {
    setTheme: (state, action) => {
      state.mode = action.payload;
    },
    toggleTheme: (state) => {
      state.mode = state.mode === 'dark' ? 'light' : 'dark';
    },
  },
});

export const { setTheme, toggleTheme } = themeSlice.actions;
export default themeSlice.reducer;
