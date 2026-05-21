import { createSlice } from '@reduxjs/toolkit';
import { generateId } from '../utils/generateId';
import { defaultResumeData } from '../utils/defaultResumeData';
import { loadResumeFromStorage } from '../utils/loadFromStorage';

const initialState = loadResumeFromStorage();

const resumeSlice = createSlice({
  name: 'resume',
  initialState,
  reducers: {
    setResumeData: (_, action) => action.payload,
    updatePersonal: (state, action) => {
      state.personal = { ...state.personal, ...action.payload };
    },
    setProfileImage: (state, action) => {
      state.personal.profileImage = action.payload;
    },
    addSkill: (state) => {
      state.skills.push({ id: generateId(), name: '', level: '' });
    },
    updateSkill: (state, action) => {
      const { id, field, value } = action.payload;
      const item = state.skills.find((s) => s.id === id);
      if (item) item[field] = value;
    },
    removeSkill: (state, action) => {
      state.skills = state.skills.filter((s) => s.id !== action.payload);
    },
    reorderSkills: (state, action) => {
      state.skills = action.payload;
    },
    addEducation: (state) => {
      state.education.push({
        id: generateId(),
        school: '',
        degree: '',
        branch: '',
        startYear: '',
        endYear: '',
        grade: '',
      });
    },
    updateEducation: (state, action) => {
      const { id, field, value } = action.payload;
      const item = state.education.find((e) => e.id === id);
      if (item) item[field] = value;
    },
    removeEducation: (state, action) => {
      state.education = state.education.filter((e) => e.id !== action.payload);
    },
    reorderEducation: (state, action) => {
      state.education = action.payload;
    },
    addExperience: (state) => {
      state.experience.push({
        id: generateId(),
        company: '',
        role: '',
        duration: '',
        responsibilities: '',
      });
    },
    updateExperience: (state, action) => {
      const { id, field, value } = action.payload;
      const item = state.experience.find((e) => e.id === id);
      if (item) item[field] = value;
    },
    removeExperience: (state, action) => {
      state.experience = state.experience.filter((e) => e.id !== action.payload);
    },
    reorderExperience: (state, action) => {
      state.experience = action.payload;
    },
    addProject: (state) => {
      state.projects.push({
        id: generateId(),
        title: '',
        description: '',
        technologies: '',
        github: '',
        liveLink: '',
      });
    },
    updateProject: (state, action) => {
      const { id, field, value } = action.payload;
      const item = state.projects.find((p) => p.id === id);
      if (item) item[field] = value;
    },
    removeProject: (state, action) => {
      state.projects = state.projects.filter((p) => p.id !== action.payload);
    },
    reorderProjects: (state, action) => {
      state.projects = action.payload;
    },
    addCertification: (state) => {
      state.certifications.push({
        id: generateId(),
        name: '',
        organization: '',
        year: '',
      });
    },
    updateCertification: (state, action) => {
      const { id, field, value } = action.payload;
      const item = state.certifications.find((c) => c.id === id);
      if (item) item[field] = value;
    },
    removeCertification: (state, action) => {
      state.certifications = state.certifications.filter(
        (c) => c.id !== action.payload
      );
    },
    reorderCertifications: (state, action) => {
      state.certifications = action.payload;
    },
    reorderSections: (state, action) => {
      state.sectionOrder = action.payload;
    },
    resetResume: () => defaultResumeData,
    importResume: (_, action) => action.payload,
  },
});

export const {
  setResumeData,
  updatePersonal,
  setProfileImage,
  addSkill,
  updateSkill,
  removeSkill,
  reorderSkills,
  addEducation,
  updateEducation,
  removeEducation,
  reorderEducation,
  addExperience,
  updateExperience,
  removeExperience,
  reorderExperience,
  addProject,
  updateProject,
  removeProject,
  reorderProjects,
  addCertification,
  updateCertification,
  removeCertification,
  reorderCertifications,
  reorderSections,
  resetResume,
  importResume,
} = resumeSlice.actions;

export default resumeSlice.reducer;
