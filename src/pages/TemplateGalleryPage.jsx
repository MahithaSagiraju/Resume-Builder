import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { FiArrowRight, FiCheck } from 'react-icons/fi';
import { TEMPLATES } from '../utils/constants';
import { setTemplate } from '../store/uiSlice';
import { templateComponents } from '../templates';

const TemplateGalleryPage = () => {
  const selected = useSelector((state) => state.ui.selectedTemplate);
  const resume = useSelector((state) => state.resume);
  const dispatch = useDispatch();

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4">
            Template <span className="gradient-text">Gallery</span>
          </h1>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            Pick a design that matches your personality. Your data stays intact when
            you switch templates.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {Object.values(TEMPLATES).map((t, i) => {
            const Template = templateComponents[t.id];
            const isSelected = selected === t.id;
            return (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`rounded-2xl overflow-hidden border-2 transition-all ${
                  isSelected
                    ? 'border-brand-500 shadow-xl shadow-brand-500/20'
                    : 'border-slate-200 dark:border-slate-700'
                }`}
              >
                <div className="p-4 bg-slate-100 dark:bg-slate-800 overflow-hidden max-h-80">
                  <div
                    style={{ transform: 'scale(0.35)', transformOrigin: 'top left', width: '285%' }}
                  >
                    <Template data={resume} />
                  </div>
                </div>
                <div className="p-5 glass">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-display font-bold text-lg">{t.name}</h3>
                    {isSelected && (
                      <span className="flex items-center gap-1 text-xs text-brand-600 font-medium">
                        <FiCheck /> Active
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-500 mb-4">{t.description}</p>
                  <button
                    type="button"
                    onClick={() => dispatch(setTemplate(t.id))}
                    className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-all ${
                      isSelected
                        ? 'bg-brand-100 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300'
                        : 'gradient-btn'
                    }`}
                  >
                    {isSelected ? 'Currently Selected' : 'Use This Template'}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center mt-14"
        >
          <Link
            to="/builder"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl gradient-btn text-lg font-semibold"
          >
            Open Builder <FiArrowRight />
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default TemplateGalleryPage;
