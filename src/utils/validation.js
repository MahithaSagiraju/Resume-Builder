export const validationRules = {
  fullName: {
    required: 'Full name is required',
    minLength: { value: 2, message: 'Name must be at least 2 characters' },
    maxLength: { value: 80, message: 'Name must be under 80 characters' },
  },
  professionalTitle: {
    required: 'Professional title is required',
    maxLength: { value: 100, message: 'Title must be under 100 characters' },
  },
  email: {
    required: 'Email is required',
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: 'Enter a valid email address',
    },
  },
  phone: {
    required: 'Phone number is required',
    pattern: {
      value: /^[\d\s+().-]{10,20}$/,
      message: 'Enter a valid phone number',
    },
  },
  summary: {
    maxLength: { value: 600, message: 'Summary must be under 600 characters' },
  },
  skillName: {
    required: 'Skill name is required',
    maxLength: { value: 50, message: 'Skill name too long' },
  },
  school: { required: 'School name is required' },
  degree: { required: 'Degree is required' },
  company: { required: 'Company name is required' },
  role: { required: 'Role is required' },
  projectTitle: { required: 'Project title is required' },
  certName: { required: 'Certificate name is required' },
};
