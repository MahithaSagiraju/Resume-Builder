import { Link } from 'react-router-dom';
import { FiFileText, FiGithub, FiHeart } from 'react-icons/fi';

const Footer = () => (
  <footer className="border-t border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 mt-auto">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 rounded-xl gradient-btn">
              <FiFileText className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-lg gradient-text">
              ResumeCraft
            </span>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md">
            Build stunning professional resumes in minutes. Live preview, multiple
            templates, PDF export, and auto-save — all in your browser.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-sm mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
            <li>
              <Link to="/builder" className="hover:text-brand-600 transition-colors">
                Resume Builder
              </Link>
            </li>
            <li>
              <Link to="/templates" className="hover:text-brand-600 transition-colors">
                Templates
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-brand-600 transition-colors">
                About
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-sm mb-4">Features</h4>
          <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
            <li>Live Preview</li>
            <li>PDF Download</li>
            <li>Drag & Drop</li>
            <li>Auto-Save</li>
          </ul>
        </div>
      </div>
      <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-slate-500">
        <p>© {new Date().getFullYear()} ResumeCraft. All rights reserved.</p>
        <p className="flex items-center gap-1">
          Built with <FiHeart className="text-rose-500 w-4 h-4" /> using React & Tailwind
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
