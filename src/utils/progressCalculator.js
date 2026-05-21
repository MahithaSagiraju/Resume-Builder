export const calculateResumeProgress = (resume) => {
  const checks = [
    !!resume.personal?.fullName?.trim(),
    !!resume.personal?.email?.trim(),
    !!resume.personal?.professionalTitle?.trim(),
    !!resume.personal?.summary?.trim(),
    resume.skills?.length > 0,
    resume.education?.length > 0,
    resume.experience?.length > 0,
    resume.projects?.length > 0,
  ];
  const completed = checks.filter(Boolean).length;
  return Math.round((completed / checks.length) * 100);
};
