import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { FiSun, FiMoon } from 'react-icons/fi';
import { toggleTheme } from '../../store/themeSlice';

const ThemeToggle = ({ className = '' }) => {
  const mode = useSelector((state) => state.theme.mode);
  const dispatch = useDispatch();
  const isDark = mode === 'dark';

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.92 }}
      onClick={() => dispatch(toggleTheme())}
      className={`relative p-2.5 rounded-xl glass hover:shadow-md transition-shadow ${className}`}
      aria-label="Toggle theme"
    >
      <motion.div
        initial={false}
        animate={{ rotate: isDark ? 180 : 0 }}
        transition={{ duration: 0.3 }}
      >
        {isDark ? (
          <FiMoon className="w-5 h-5 text-amber-400" />
        ) : (
          <FiSun className="w-5 h-5 text-amber-500" />
        )}
      </motion.div>
    </motion.button>
  );
};

export default ThemeToggle;
