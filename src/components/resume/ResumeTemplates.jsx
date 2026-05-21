import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { FiCheck } from 'react-icons/fi';
import { TEMPLATES } from '../../utils/constants';
import { setTemplate } from '../../store/uiSlice';

const ResumeTemplates = ({ compact = false }) => {
  const selected = useSelector((state) => state.ui.selectedTemplate);
  const dispatch = useDispatch();

  return (
    <div className={`grid gap-3 ${compact ? 'grid-cols-3' : 'grid-cols-1 sm:grid-cols-3'}`}>
      {Object.values(TEMPLATES).map((t) => (
        <motion.button
          key={t.id}
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => dispatch(setTemplate(t.id))}
          className={`relative rounded-xl overflow-hidden border-2 transition-all text-left ${
            selected === t.id
              ? 'border-brand-500 shadow-lg shadow-brand-500/20'
              : 'border-slate-200 dark:border-slate-700 hover:border-brand-300'
          }`}
        >
          <div
            className={`h-20 bg-gradient-to-br ${t.previewClass} flex items-end p-3`}
          >
            <span className="text-white text-xs font-semibold drop-shadow">
              {t.name}
            </span>
          </div>
          {!compact && (
            <div className="p-3 bg-white dark:bg-slate-800">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t.description}
              </p>
            </div>
          )}
          {selected === t.id && (
            <span className="absolute top-2 right-2 p-1 rounded-full bg-brand-500 text-white">
              <FiCheck className="w-3 h-3" />
            </span>
          )}
        </motion.button>
      ))}
    </div>
  );
};

export default ResumeTemplates;
