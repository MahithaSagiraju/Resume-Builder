import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiCode,
  FiHeart,
  FiShield,
  FiZap,
  FiArrowRight,
} from 'react-icons/fi';

const AboutPage = () => (
  <div className="py-12 sm:py-20">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4">
          About <span className="gradient-text">ResumeCraft</span>
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-lg">
          A modern, privacy-first resume builder built for job seekers everywhere.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass rounded-2xl p-8 mb-8"
      >
        <h2 className="font-display text-xl font-bold mb-4">Our Mission</h2>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          ResumeCraft helps professionals create polished, ATS-friendly resumes without
          complicated software or expensive subscriptions. We believe everyone deserves
          access to tools that help them present their best selves to employers.
        </p>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
          Built with React, Tailwind CSS, and modern web technologies, ResumeCraft runs
          entirely in your browser. Your data never leaves your device — it&apos;s stored
          securely in localStorage with automatic save.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-3 gap-6 mb-12">
        {[
          { icon: FiShield, title: 'Privacy First', desc: 'Data stays on your device. No accounts required.' },
          { icon: FiZap, title: 'Lightning Fast', desc: 'Instant preview and PDF generation.' },
          { icon: FiCode, title: 'Open Stack', desc: 'React, Redux, Tailwind, Framer Motion.' },
        ].map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.08 }}
            className="glass rounded-2xl p-6 text-center"
          >
            <div className="inline-flex p-3 rounded-xl bg-brand-100 dark:bg-brand-900/40 text-brand-600 mb-3">
              <item.icon className="w-6 h-6" />
            </div>
            <h3 className="font-semibold mb-2">{item.title}</h3>
            <p className="text-sm text-slate-500">{item.desc}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="glass rounded-2xl p-8 text-center"
      >
        <h2 className="font-display text-xl font-bold mb-4">Tech Stack</h2>
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {[
            'React 19',
            'Vite',
            'Tailwind CSS',
            'Redux Toolkit',
            'React Hook Form',
            'Framer Motion',
            'html2pdf.js',
            '@hello-pangea/dnd',
          ].map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>
        <p className="text-sm text-slate-500 flex items-center justify-center gap-1 mb-6">
          Made with <FiHeart className="text-rose-500" /> for job seekers
        </p>
        <Link
          to="/builder"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl gradient-btn font-semibold"
        >
          Start Building <FiArrowRight />
        </Link>
      </motion.div>
    </div>
  </div>
);

export default AboutPage;
