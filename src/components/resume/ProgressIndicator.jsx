import { motion } from 'framer-motion';
import { useSelector } from 'react-redux';
import { calculateResumeProgress } from '../../utils/progressCalculator';

const ProgressIndicator = () => {
  const resume = useSelector((state) => state.resume);
  const progress = calculateResumeProgress(resume);

  return (
    <div className="w-full">
      <div className="flex justify-between text-xs mb-1.5">
        <span className="font-medium text-slate-600 dark:text-slate-300">
          Resume Progress
        </span>
        <span className="text-brand-600 dark:text-brand-400 font-semibold">
          {progress}%
        </span>
      </div>
      <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-brand-500 to-violet-500"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
};

export default ProgressIndicator;
