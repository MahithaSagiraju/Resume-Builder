import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaLinkedin,
  FaGithub,
  FaGlobe,
} from 'react-icons/fa';
import { ContactLine, SectionTitle, BulletList, ProfileAvatar } from './shared';

const CreativeDark = ({ data }) => {
  const { personal, skills, education, experience, projects, certifications, sectionOrder } =
    data;

  const renderSection = (key) => {
    switch (key) {
      case 'skills':
        return skills?.length > 0 ? (
          <section key="skills" className="mb-5">
            <SectionTitle className="text-emerald-400">Skills</SectionTitle>
            <div className="grid grid-cols-2 gap-2">
              {skills.map((s) => (
                <div
                  key={s.id}
                  className="bg-slate-800/80 rounded-lg px-3 py-2 border border-slate-700"
                >
                  <span className="text-slate-100 text-sm font-medium">{s.name}</span>
                  {s.level && (
                    <span className="block text-[10px] text-emerald-400/80">{s.level}</span>
                  )}
                </div>
              ))}
            </div>
          </section>
        ) : null;
      case 'education':
        return education?.length > 0 ? (
          <section key="education" className="mb-5">
            <SectionTitle className="text-emerald-400">Education</SectionTitle>
            {education.map((e) => (
              <div
                key={e.id}
                className="mb-3 p-3 rounded-lg bg-slate-800/50 border-l-4 border-emerald-500"
              >
                <h3 className="font-semibold text-white">{e.school}</h3>
                <p className="text-sm text-slate-400">
                  {e.degree}
                  {e.branch ? ` · ${e.branch}` : ''}
                </p>
                <p className="text-xs text-emerald-400/90 mt-1">
                  {e.startYear} – {e.endYear}
                  {e.grade ? ` · ${e.grade}` : ''}
                </p>
              </div>
            ))}
          </section>
        ) : null;
      case 'experience':
        return experience?.length > 0 ? (
          <section key="experience" className="mb-5">
            <SectionTitle className="text-emerald-400">Experience</SectionTitle>
            {experience.map((ex) => (
              <div key={ex.id} className="mb-4 relative pl-4 border-l border-emerald-500/40">
                <div className="absolute -left-1.5 top-1 w-3 h-3 rounded-full bg-emerald-500" />
                <h3 className="font-semibold text-white">{ex.role}</h3>
                <p className="text-sm text-emerald-400">{ex.company}</p>
                <p className="text-xs text-slate-500 mb-1">{ex.duration}</p>
                <BulletList text={ex.responsibilities} className="text-slate-400" />
              </div>
            ))}
          </section>
        ) : null;
      case 'projects':
        return projects?.length > 0 ? (
          <section key="projects" className="mb-5">
            <SectionTitle className="text-emerald-400">Projects</SectionTitle>
            {projects.map((p) => (
              <div
                key={p.id}
                className="mb-3 p-3 rounded-lg bg-gradient-to-r from-slate-800 to-slate-800/30 border border-slate-700"
              >
                <h3 className="font-semibold text-white">{p.title}</h3>
                <p className="text-sm text-slate-400 mt-0.5">{p.description}</p>
                <p className="text-xs text-cyan-400 mt-1">{p.technologies}</p>
                <div className="text-[10px] text-slate-500 mt-1">
                  {p.github} {p.liveLink && `· ${p.liveLink}`}
                </div>
              </div>
            ))}
          </section>
        ) : null;
      case 'certifications':
        return certifications?.length > 0 ? (
          <section key="certifications" className="mb-5">
            <SectionTitle className="text-emerald-400">Certifications</SectionTitle>
            <div className="flex flex-wrap gap-2">
              {certifications.map((c) => (
                <span
                  key={c.id}
                  className="px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-300 text-xs border border-emerald-500/30"
                >
                  {c.name} ({c.year})
                </span>
              ))}
            </div>
          </section>
        ) : null;
      default:
        return null;
    }
  };

  return (
    <div className="resume-page bg-slate-900 text-slate-200 min-h-[297mm]">
      <div className="h-2 bg-gradient-to-r from-emerald-500 via-cyan-500 to-violet-500" />
      <div className="p-8">
        <header className="flex gap-6 items-start mb-8">
          <ProfileAvatar
            src={personal.profileImage}
            name={personal.fullName}
            variant="dark"
            size="md"
          />
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-white tracking-tight">
              {personal.fullName || 'Your Name'}
            </h1>
            <p className="text-emerald-400 font-medium mt-0.5">
              {personal.professionalTitle}
            </p>
            <div className="flex flex-wrap gap-3 mt-3 text-xs text-slate-400">
              <ContactLine icon={FaEnvelope}>{personal.email}</ContactLine>
              <ContactLine icon={FaPhone}>{personal.phone}</ContactLine>
              <ContactLine icon={FaMapMarkerAlt}>{personal.address}</ContactLine>
              <ContactLine icon={FaLinkedin}>{personal.linkedin}</ContactLine>
              <ContactLine icon={FaGithub}>{personal.github}</ContactLine>
              <ContactLine icon={FaGlobe}>{personal.portfolio}</ContactLine>
            </div>
          </div>
        </header>
        {personal.summary && (
          <section className="mb-6 p-4 rounded-xl bg-slate-800/60 border border-slate-700">
            <SectionTitle className="text-emerald-400 mb-2">About</SectionTitle>
            <p className="text-sm text-slate-300 leading-relaxed">{personal.summary}</p>
          </section>
        )}
        {sectionOrder.map(renderSection)}
      </div>
    </div>
  );
};

export default CreativeDark;
