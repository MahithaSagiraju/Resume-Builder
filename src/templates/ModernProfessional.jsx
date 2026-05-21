import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaLinkedin,
  FaGithub,
  FaGlobe,
} from 'react-icons/fa';
import { ContactLine, SectionTitle, BulletList, ProfileAvatar } from './shared';

const ModernProfessional = ({ data }) => {
  const { personal, skills, education, experience, projects, certifications, sectionOrder } =
    data;

  const renderSection = (key) => {
    switch (key) {
      case 'skills':
        return skills?.length > 0 ? (
          <section key="skills" className="mb-5">
            <SectionTitle className="text-indigo-600 border-b-2 border-indigo-200 pb-1">
              Skills
            </SectionTitle>
            <div className="flex flex-wrap gap-2">
              {skills.map((s) => (
                <span
                  key={s.id}
                  className="px-3 py-1 bg-indigo-50 text-indigo-800 text-xs font-medium rounded-full"
                >
                  {s.name}
                  {s.level ? ` · ${s.level}` : ''}
                </span>
              ))}
            </div>
          </section>
        ) : null;
      case 'education':
        return education?.length > 0 ? (
          <section key="education" className="mb-5">
            <SectionTitle className="text-indigo-600 border-b-2 border-indigo-200 pb-1">
              Education
            </SectionTitle>
            {education.map((e) => (
              <div key={e.id} className="mb-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-slate-800">{e.school}</h3>
                    <p className="text-sm text-slate-600">
                      {e.degree}
                      {e.branch ? ` — ${e.branch}` : ''}
                    </p>
                  </div>
                  <span className="text-xs text-slate-500 whitespace-nowrap">
                    {e.startYear} – {e.endYear}
                  </span>
                </div>
                {e.grade && (
                  <p className="text-xs text-indigo-600 mt-0.5">{e.grade}</p>
                )}
              </div>
            ))}
          </section>
        ) : null;
      case 'experience':
        return experience?.length > 0 ? (
          <section key="experience" className="mb-5">
            <SectionTitle className="text-indigo-600 border-b-2 border-indigo-200 pb-1">
              Experience
            </SectionTitle>
            {experience.map((ex) => (
              <div key={ex.id} className="mb-4">
                <div className="flex justify-between">
                  <h3 className="font-semibold text-slate-800">{ex.role}</h3>
                  <span className="text-xs text-slate-500">{ex.duration}</span>
                </div>
                <p className="text-sm text-indigo-700 font-medium">{ex.company}</p>
                <BulletList text={ex.responsibilities} className="text-slate-600 mt-1" />
              </div>
            ))}
          </section>
        ) : null;
      case 'projects':
        return projects?.length > 0 ? (
          <section key="projects" className="mb-5">
            <SectionTitle className="text-indigo-600 border-b-2 border-indigo-200 pb-1">
              Projects
            </SectionTitle>
            {projects.map((p) => (
              <div key={p.id} className="mb-3">
                <h3 className="font-semibold text-slate-800">{p.title}</h3>
                <p className="text-sm text-slate-600">{p.description}</p>
                {p.technologies && (
                  <p className="text-xs text-indigo-600 mt-0.5">{p.technologies}</p>
                )}
                <div className="text-xs text-slate-500 mt-0.5 space-x-2">
                  {p.github && <span>{p.github}</span>}
                  {p.liveLink && <span>{p.liveLink}</span>}
                </div>
              </div>
            ))}
          </section>
        ) : null;
      case 'certifications':
        return certifications?.length > 0 ? (
          <section key="certifications" className="mb-5">
            <SectionTitle className="text-indigo-600 border-b-2 border-indigo-200 pb-1">
              Certifications
            </SectionTitle>
            {certifications.map((c) => (
              <div key={c.id} className="flex justify-between text-sm mb-1">
                <span className="font-medium text-slate-800">{c.name}</span>
                <span className="text-slate-500">
                  {c.organization} · {c.year}
                </span>
              </div>
            ))}
          </section>
        ) : null;
      default:
        return null;
    }
  };

  return (
    <div className="resume-page flex text-slate-800 bg-white text-[11px] leading-relaxed">
      {/* Sidebar */}
      <aside className="w-[32%] bg-gradient-to-b from-indigo-700 to-indigo-900 text-white p-6 shrink-0">
        <div className="flex flex-col items-center mb-6">
          <ProfileAvatar
            src={personal.profileImage}
            name={personal.fullName}
            variant="dark"
          />
        </div>
        <h1 className="text-xl font-bold text-center leading-tight">
          {personal.fullName || 'Your Name'}
        </h1>
        <p className="text-indigo-200 text-center text-sm mt-1 mb-6">
          {personal.professionalTitle}
        </p>
        <SectionTitle className="text-indigo-200 mb-2">Contact</SectionTitle>
        <div className="flex flex-col gap-2 text-indigo-100 text-xs">
          <ContactLine icon={FaEnvelope}>{personal.email}</ContactLine>
          <ContactLine icon={FaPhone}>{personal.phone}</ContactLine>
          <ContactLine icon={FaMapMarkerAlt}>{personal.address}</ContactLine>
          <ContactLine icon={FaLinkedin}>{personal.linkedin}</ContactLine>
          <ContactLine icon={FaGithub}>{personal.github}</ContactLine>
          <ContactLine icon={FaGlobe}>{personal.portfolio}</ContactLine>
        </div>
        {skills?.length > 0 && (
          <div className="mt-8">
            <SectionTitle className="text-indigo-200 mb-2">Core Skills</SectionTitle>
            <ul className="space-y-1.5 text-xs">
              {skills.slice(0, 8).map((s) => (
                <li key={s.id} className="flex justify-between">
                  <span>{s.name}</span>
                  {s.level && (
                    <span className="text-indigo-300 text-[10px]">{s.level}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </aside>
      {/* Main */}
      <main className="flex-1 p-8">
        {personal.summary && (
          <section className="mb-6">
            <SectionTitle className="text-indigo-600 border-b-2 border-indigo-200 pb-1">
              Professional Summary
            </SectionTitle>
            <p className="text-sm text-slate-600 leading-relaxed">{personal.summary}</p>
          </section>
        )}
        {sectionOrder.map(renderSection)}
      </main>
    </div>
  );
};

export default ModernProfessional;
