import PersonalInfoForm from './PersonalInfoForm';
import SkillsForm from './SkillsForm';
import EducationForm from './EducationForm';
import ExperienceForm from './ExperienceForm';
import ProjectsForm from './ProjectsForm';
import CertificationForm from './CertificationForm';
import SectionOrderForm from './SectionOrderForm';

const ResumeForm = () => (
  <div className="space-y-6 pb-8">
    <PersonalInfoForm />
    <SectionOrderForm />
    <SkillsForm />
    <EducationForm />
    <ExperienceForm />
    <ProjectsForm />
    <CertificationForm />
  </div>
);

export default ResumeForm;
