import { useDispatch, useSelector } from 'react-redux';
import { FiPlus, FiTrash2, FiAward } from 'react-icons/fi';
import {
  addCertification,
  updateCertification,
  removeCertification,
  reorderCertifications,
} from '../../store/resumeSlice';
import SectionCard from './SectionCard';
import DragDropSection from '../resume/DragDropSection';

const CertificationForm = () => {
  const certifications = useSelector((state) => state.resume.certifications);
  const dispatch = useDispatch();

  return (
    <SectionCard
      title="Certifications"
      icon={FiAward}
      action={
        <button
          type="button"
          onClick={() => dispatch(addCertification())}
          className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium rounded-lg gradient-btn"
        >
          <FiPlus className="w-4 h-4" /> Add
        </button>
      }
    >
      <DragDropSection
        items={certifications}
        droppableId="certifications-list"
        onReorder={(items) => dispatch(reorderCertifications(items))}
        renderItem={(cert) => (
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
            <div className="sm:col-span-5">
              <label className="text-xs text-slate-500 mb-1 block">Certificate Name *</label>
              <input
                value={cert.name}
                onChange={(e) =>
                  dispatch(updateCertification({ id: cert.id, field: 'name', value: e.target.value }))
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm"
              />
            </div>
            <div className="sm:col-span-4">
              <label className="text-xs text-slate-500 mb-1 block">Organization</label>
              <input
                value={cert.organization}
                onChange={(e) =>
                  dispatch(updateCertification({ id: cert.id, field: 'organization', value: e.target.value }))
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs text-slate-500 mb-1 block">Year</label>
              <input
                value={cert.year}
                onChange={(e) =>
                  dispatch(updateCertification({ id: cert.id, field: 'year', value: e.target.value }))
                }
                placeholder="2024"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm"
              />
            </div>
            <div className="sm:col-span-1 flex justify-end">
              <button
                type="button"
                onClick={() => dispatch(removeCertification(cert.id))}
                className="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-lg"
              >
                <FiTrash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      />
    </SectionCard>
  );
};

export default CertificationForm;
