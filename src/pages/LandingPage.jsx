import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiEdit3,
  FiEye,
  FiDownload,
  FiLayers,
  FiSave,
  FiStar,
  FiArrowRight,
} from 'react-icons/fi';
import { TEMPLATES } from '../utils/constants';

const features = [
  {
    icon: FiEdit3,
    title: 'Smart Form Builder',
    desc: 'Dynamic sections with validation. Add skills, experience, projects, and more.',
  },
  {
    icon: FiEye,
    title: 'Live Preview',
    desc: 'See changes instantly in a professional side-by-side layout.',
  },
  {
    icon: FiLayers,
    title: '3 Premium Templates',
    desc: 'Modern, Minimal, and Creative themes — switch without losing data.',
  },
  {
    icon: FiDownload,
    title: 'PDF Export',
    desc: 'Download print-ready A4 resumes with one click.',
  },
  {
    icon: FiSave,
    title: 'Auto-Save',
    desc: 'Your progress is saved locally. Never lose your work.',
  },
  {
    icon: FiStar,
    title: 'Drag & Drop',
    desc: 'Reorder skills, jobs, projects, and resume sections effortlessly.',
  },
];

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Product Manager',
    text: 'Landed 3 interviews in two weeks. The templates look incredibly professional.',
    avatar: 'SM',
  },
  {
    name: 'James Okonkwo',
    role: 'UX Designer',
    text: 'Finally a resume builder that doesn\'t feel clunky. The live preview is a game changer.',
    avatar: 'JO',
  },
  {
    name: 'Priya Sharma',
    role: 'Data Scientist',
    text: 'PDF export quality is excellent. Exactly what recruiters expect.',
    avatar: 'PS',
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const LandingPage = () => (
  <div>
    {/* Hero */}
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-50 via-white to-violet-50 dark:from-slate-950 dark:via-slate-900 dark:to-brand-950/30" />
      <div className="absolute top-20 left-10 w-72 h-72 bg-brand-400/20 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-violet-400/20 rounded-full blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-brand-100 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300 mb-6">
            Free · No signup required
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
            Build Your Dream Resume in{' '}
            <span className="gradient-text">Minutes</span>
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto">
            Create stunning, ATS-friendly resumes with live preview, professional
            templates, drag-and-drop sections, and instant PDF download.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/builder"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl gradient-btn text-lg font-semibold"
            >
              Start Building Free <FiArrowRight />
            </Link>
            <Link
              to="/templates"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl glass font-semibold text-slate-700 dark:text-slate-200 hover:shadow-lg transition-shadow"
            >
              Browse Templates
            </Link>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-16 max-w-4xl mx-auto"
        >
          <div className="glass rounded-2xl p-2 shadow-2xl">
            <div className="rounded-xl overflow-hidden bg-gradient-to-br from-indigo-600 to-violet-700 aspect-[16/9] flex items-center justify-center">
              <div className="text-center text-white p-8">
                <p className="text-sm opacity-80 mb-2">Live Preview</p>
                <h3 className="text-2xl font-bold">Alexandra Chen</h3>
                <p className="text-indigo-200">Senior Full Stack Developer</p>
                <div className="mt-6 flex justify-center gap-2 flex-wrap">
                  {['React', 'TypeScript', 'Node.js', 'AWS'].map((s) => (
                    <span
                      key={s}
                      className="px-3 py-1 bg-white/20 rounded-full text-xs"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>

    {/* Features */}
    <section className="py-20 bg-white/50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeUp} className="text-center mb-14">
          <h2 className="font-display text-3xl font-bold mb-4">
            Everything You Need
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            A complete resume toolkit — from first draft to downloadable PDF.
          </p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              {...fadeUp}
              transition={{ delay: i * 0.08 }}
              className="glass rounded-2xl p-6 card-hover"
            >
              <div className="p-3 rounded-xl bg-brand-100 dark:bg-brand-900/40 text-brand-600 dark:text-brand-400 w-fit mb-4">
                <f.icon className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Template examples */}
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeUp} className="text-center mb-12">
          <h2 className="font-display text-3xl font-bold mb-4">Resume Examples</h2>
          <p className="text-slate-500">Choose from professionally designed templates</p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6">
          {Object.values(TEMPLATES).map((t, i) => (
            <motion.div
              key={t.id}
              {...fadeUp}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl overflow-hidden card-hover shadow-lg"
            >
              <div className={`h-48 bg-gradient-to-br ${t.previewClass} p-6 flex flex-col justify-end`}>
                <h3 className="text-white font-bold text-xl">{t.name}</h3>
              </div>
              <div className="p-4 glass">
                <p className="text-sm text-slate-500">{t.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <section className="py-20 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeUp} className="text-center mb-12">
          <h2 className="font-display text-3xl font-bold">Loved by Job Seekers</h2>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              {...fadeUp}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-6"
            >
              <p className="text-slate-600 dark:text-slate-300 italic mb-4">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full gradient-btn flex items-center justify-center text-white text-sm font-bold">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-20">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <motion.div {...fadeUp} className="glass rounded-3xl p-10 sm:p-14">
          <h2 className="font-display text-3xl font-bold mb-4">
            Ready to Land Your Next Role?
          </h2>
          <p className="text-slate-500 mb-8">
            Join thousands building better resumes with ResumeCraft.
          </p>
          <Link
            to="/builder"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl gradient-btn text-lg font-semibold"
          >
            Create My Resume <FiArrowRight />
          </Link>
        </motion.div>
      </div>
    </section>
  </div>
);

export default LandingPage;
