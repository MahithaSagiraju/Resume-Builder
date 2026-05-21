import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaLinkedin,
  FaGithub,
  FaGlobe,
} from 'react-icons/fa';
import { ContactLine, SectionTitle, BulletList, ProfileAvatar } from './shared';

const MinimalElegant = ({ data }) => {
  const { personal, skills, education, experience, projects, certifications, sectionOrder } =
    data;

  const renderSection = (key) => {
    switch (key) {
      case 'skills':
        return skills?.length > 0 ? (
          <section key="skills" className="mb-6">
            <SectionTitle className="text-slate-400 font-serif text-sm tracking-[0.2em]">
              Skills
            </SectionTitle>
            <p className="text-sm text-slate-700 leading-relaxed">
              {skills.map((s) => s.name + (s.level ? ` (${s.level})` : '')).join(' · ')}
            </p>
          </section>
        ) : null;
      case 'education':
        return education?.length > 0 ? (
          <section key="education" className="mb-6">
            <SectionTitle className="text-slate-400 font-serif text-sm tracking-[0.2em]">
              Education
            </SectionTitle>
            {education.map((e) => (
              <div key={e.id} className="mb-4 border-l-2 border-slate-200 pl-4">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-serif text-lg text-slate-900">{e.school}</h3>
                  <span className="text-xs text-slate-400 font-mono">
                    {e.startYear}–{e.endYear}
                  </span>
                </div>
                <p className="text-sm italic text-slate-600">
                  {e.degree}
                  {e.branch && `, ${e.branch}`}
                </p>
                {e.grade && <p className="text-xs text-slate-500 mt-0.5">{e.grade}</p>}
              </div>
            ))}
          </section>
        ) : null;
      case 'experience':
        return experience?.length > 0 ? (
          <section key="experience" className="mb-6">
            <SectionTitle className="text-slate-400 font-serif text-sm tracking-[0.2em]">
              Experience
            </SectionTitle>
            {experience.map((ex) => (
              <div key={ex.id} className="mb-5 border-l-2 border-slate-200 pl-4">
                <div className="flex justify-between">
                  <h3 className="font-serif text-base text-slate-900">{ex.role}</h3>
                  <span className="text-xs text-slate-400">{ex.duration}</span>
                </div>
                <p className="text-sm text-slate-500 mb-1">{ex.company}</p>
                <BulletList text={ex.responsibilities} className="text-slate-600" />
              </div>
            ))}
          </section>
        ) : null;
      case 'projects':
        return projects?.length > 0 ? (
          <section key="projects" className="mb-6">
            <SectionTitle className="text-slate-400 font-serif text-sm tracking-[0.2em]">
              Projects
            </SectionTitle>
            {projects.map((p) => (
              <div key={p.id} className="mb-3">
                <h3 className="font-serif text-base text-slate-900">{p.title}</h3>
                <p className="text-sm text-slate-600">{p.description}</p>
                <p className="text-xs text-slate-400 mt-0.5">
                  {[p.technologies, p.github, p.liveLink].filter(Boolean).join(' · ')}
                </p>
              </div>
            ))}
          </section>
        ) : null;
      case 'certifications':
        return certifications?.length > 0 ? (
          <section key="certifications" className="mb-6">
            <SectionTitle className="text-slate-400 font-serif text-sm tracking-[0.2em]">
              Certifications
            </SectionTitle>
            {certifications.map((c) => (
              <p key={c.id} className="text-sm text-slate-700 mb-1">
                <span className="font-medium">{c.name}</span>
                <span className="text-slate-400"> — {c.organization}, {c.year}</span>
              </p>
            ))}
          </section>
        ) : null;
      default:
        return null;
    }
  };

  return (
    <div className="resume-page bg-white text-slate-800 p-10 text-[11px]">
      <header className="text-center border-b border-slate-200 pb-8 mb-8">
        <div className="flex justify-center mb-4">
          <ProfileAvatar src={personal.profileImage} name={personal.fullName} />
        </div>
        <h1 className="font-serif text-3xl tracking-tight text-slate-900">
          {personal.fullName || 'Your Name'}
        </h1>
        <p className="text-slate-500 mt-1 text-sm tracking-wide">
          {personal.professionalTitle}
        </p>
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 mt-4 text-xs text-slate-500">
          <ContactLine icon={FaEnvelope}>{personal.email}</ContactLine>
          <ContactLine icon={FaPhone}>{personal.phone}</ContactLine>
          <ContactLine icon={FaMapMarkerAlt}>{personal.address}</ContactLine>
          <ContactLine icon={FaLinkedin}>{personal.linkedin}</ContactLine>
          <ContactLine icon={FaGithub}>{personal.github}</ContactLine>
          <ContactLine icon={FaGlobe}>{personal.portfolio}</ContactLine>
        </div>
      </header>
      {personal.summary && (
        <section className="mb-8 max-w-2xl mx-auto text-center">
          <p className="text-sm text-slate-600 leading-relaxed italic">
            {personal.summary}
          </p>
        </section>
      )}
      <div className="max-w-2xl mx-auto">{sectionOrder.map(renderSection)}</div>
    </div>
  );
};

export default MinimalElegant;
