import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { FiEdit, FiEye } from 'react-icons/fi';
import { useAutoSave } from '../hooks/useAutoSave';
import ResumeForm from '../components/forms/ResumeForm';
import ResumePreview from '../components/resume/ResumePreview';
import ResumeTemplates from '../components/resume/ResumeTemplates';
import PDFDownloadButton from '../components/resume/PDFDownloadButton';
import AutoSaveIndicator from '../components/resume/AutoSaveIndicator';
import ProgressIndicator from '../components/resume/ProgressIndicator';
import ClearDataButton from '../components/resume/ClearDataButton';
import { setMobileView } from '../store/uiSlice';

const ResumeBuilderPage = () => {
  useAutoSave();
  const mobileView = useSelector((state) => state.ui.mobileView);
  const dispatch = useDispatch();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Toolbar */}
      <div className="sticky top-16 z-40 glass border-b border-slate-200/50 dark:border-slate-800/50">
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 py-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-xl font-bold">Resume Builder</h1>
              <AutoSaveIndicator />
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="w-40 hidden sm:block">
                <ProgressIndicator />
              </div>
              <ClearDataButton />
              <PDFDownloadButton />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-xs text-slate-500 mb-2">Template</p>
            <ResumeTemplates compact />
          </div>
          {/* Mobile toggle */}
          <div className="flex lg:hidden mt-4 p-1 rounded-xl bg-slate-200 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => dispatch(setMobileView('form'))}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-colors ${
                mobileView === 'form'
                  ? 'bg-white dark:bg-slate-700 shadow-sm'
                  : 'text-slate-500'
              }`}
            >
              <FiEdit className="w-4 h-4" /> Form
            </button>
            <button
              type="button"
              onClick={() => dispatch(setMobileView('preview'))}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-colors ${
                mobileView === 'preview'
                  ? 'bg-white dark:bg-slate-700 shadow-sm'
                  : 'text-slate-500'
              }`}
            >
              <FiEye className="w-4 h-4" /> Preview
            </button>
          </div>
        </div>
      </div>

      {/* Split layout */}
      <div className="max-w-[1800px] mx-auto px-4 sm:px-6 py-6">
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Form panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={mobileView === 'form' ? 'form-visible' : 'form'}
              className={`${
                mobileView === 'preview' ? 'hidden lg:block' : 'block'
              } max-h-[calc(100vh-220px)] overflow-y-auto pr-1 scrollbar-thin`}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <ResumeForm />
            </motion.div>
          </AnimatePresence>

          {/* Preview panel */}
          <div
            className={`${
              mobileView === 'form' ? 'hidden lg:block' : 'block'
            } lg:sticky lg:top-36`}
          >
            <div className="glass rounded-2xl p-4 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-sm text-slate-600 dark:text-slate-300">
                  Live Preview
                </h2>
                <span className="text-xs text-slate-400">A4 Format</span>
              </div>
              <div className="overflow-auto max-h-[calc(100vh-280px)] rounded-xl bg-slate-100 dark:bg-slate-800/50 p-4 flex justify-center">
                <ResumePreview />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilderPage;
