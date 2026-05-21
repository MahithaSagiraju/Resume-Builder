import { motion } from 'framer-motion';

const LoadingSpinner = () => (
  <div className="flex items-center justify-center min-h-[40vh]">
    <motion.div
      className="w-12 h-12 rounded-full border-4 border-brand-200 border-t-brand-600"
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
    />
  </div>
);

export default LoadingSpinner;
