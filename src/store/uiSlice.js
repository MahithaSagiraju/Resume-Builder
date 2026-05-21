import { createSlice } from '@reduxjs/toolkit';
import { loadTemplateFromStorage } from '../utils/loadFromStorage';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    selectedTemplate: loadTemplateFromStorage(),
    mobileView: 'form',
    lastSaved: null,
    isSaving: false,
  },
  reducers: {
    setTemplate: (state, action) => {
      state.selectedTemplate = action.payload;
    },
    setMobileView: (state, action) => {
      state.mobileView = action.payload;
    },
    setLastSaved: (state, action) => {
      state.lastSaved = action.payload;
      state.isSaving = false;
    },
    setSaving: (state, action) => {
      state.isSaving = action.payload;
    },
  },
});

export const { setTemplate, setMobileView, setLastSaved, setSaving } =
  uiSlice.actions;
export default uiSlice.reducer;
