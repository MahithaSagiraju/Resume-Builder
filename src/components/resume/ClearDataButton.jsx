import { useDispatch } from 'react-redux';
import { FiTrash2 } from 'react-icons/fi';
import { resetResume } from '../../store/resumeSlice';

const ClearDataButton = () => {
  const dispatch = useDispatch();

  const handleClear = () => {
    if (
      window.confirm(
        'Clear all resume data? This will reset to sample data. Your current work will be lost.'
      )
    ) {
      dispatch(resetResume());
    }
  };

  return (
    <button
      type="button"
      onClick={handleClear}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-colors"
    >
      <FiTrash2 className="w-4 h-4" />
      Clear All
    </button>
  );
};

export default ClearDataButton;
