import { motion, AnimatePresence } from 'framer-motion';
import { useSelector } from 'react-redux';
import { templateComponents } from '../../templates';

const ResumePreview = ({ exportId = 'resume-preview-export' }) => {
  const resume = useSelector((state) => state.resume);
  const templateId = useSelector((state) => state.ui.selectedTemplate);
  const Template = templateComponents[templateId] || templateComponents.modern;

  return (
    <div id="resume-preview-root" className="overflow-auto">
      <AnimatePresence mode="wait">
        <motion.div
          key={templateId}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          data-preview-scaler
          className="origin-top"
          style={{ transform: 'scale(0.65)', transformOrigin: 'top center' }}
        >
          <div id={exportId}>
            <Template data={resume} />
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default ResumePreview;
