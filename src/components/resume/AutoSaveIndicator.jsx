import { motion, AnimatePresence } from 'framer-motion';
import { useSelector } from 'react-redux';
import { FiCheck, FiLoader } from 'react-icons/fi';

const AutoSaveIndicator = () => {
  const { isSaving, lastSaved } = useSelector((state) => state.ui);

  const formatTime = (iso) => {
    if (!iso) return '';
    return new Date(iso).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={isSaving ? 'saving' : 'saved'}
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400"
      >
        {isSaving ? (
          <>
            <FiLoader className="w-3.5 h-3.5 animate-spin text-brand-500" />
            <span>Saving...</span>
          </>
        ) : (
          <>
            <FiCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span>Saved {lastSaved ? `at ${formatTime(lastSaved)}` : ''}</span>
          </>
        )}
      </motion.div>
    </AnimatePresence>
  );
};

export default AutoSaveIndicator;
