import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiDownload } from 'react-icons/fi';
import { useSelector } from 'react-redux';
import { downloadResumePDF } from '../../utils/pdfExport';

const PDFDownloadButton = ({ className = '' }) => {
  const [loading, setLoading] = useState(false);
  const fullName = useSelector((state) => state.resume.personal.fullName);

  const handleDownload = async () => {
    setLoading(true);
    try {
      await downloadResumePDF(
        'resume-preview-export',
        fullName || 'resume'
      );
    } catch (err) {
      console.error(err);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.97 }}
      onClick={handleDownload}
      disabled={loading}
      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl gradient-btn text-sm font-semibold disabled:opacity-60 ${className}`}
    >
      <FiDownload className={`w-4 h-4 ${loading ? 'animate-bounce' : ''}`} />
      {loading ? 'Generating PDF...' : 'Download PDF'}
    </motion.button>
  );
};

export default PDFDownloadButton;
