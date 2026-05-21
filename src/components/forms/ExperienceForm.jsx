import { useDispatch, useSelector } from 'react-redux';
import { FiPlus, FiTrash2, FiBriefcase } from 'react-icons/fi';
import {
  addExperience,
  updateExperience,
  removeExperience,
  reorderExperience,
} from '../../store/resumeSlice';
import SectionCard from './SectionCard';
import DragDropSection from '../resume/DragDropSection';

const ExperienceForm = () => {
  const experience = useSelector((state) => state.resume.experience);
  const dispatch = useDispatch();

  return (
    <SectionCard
      title="Work Experience"
      icon={FiBriefcase}
      action={
        <button
          type="button"
          onClick={() => dispatch(addExperience())}
          className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium rounded-lg gradient-btn"
        >
          <FiPlus className="w-4 h-4" /> Add
        </button>
      }
    >
      <DragDropSection
        items={experience}
        droppableId="experience-list"
        onReorder={(items) => dispatch(reorderExperience(items))}
        renderItem={(exp) => (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-slate-500 mb-1 block">Company *</label>
                <input
                  value={exp.company}
                  onChange={(e) =>
                    dispatch(updateExperience({ id: exp.id, field: 'company', value: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-slate-500 mb-1 block">Role *</label>
                <input
                  value={exp.role}
                  onChange={(e) =>
                    dispatch(updateExperience({ id: exp.id, field: 'role', value: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs text-slate-500 mb-1 block">Duration</label>
                <input
                  value={exp.duration}
                  onChange={(e) =>
                    dispatch(updateExperience({ id: exp.id, field: 'duration', value: e.target.value }))
                  }
                  placeholder="Jan 2020 — Present"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs text-slate-500 mb-1 block">
                  Responsibilities (one per line)
                </label>
                <textarea
                  rows={4}
                  value={exp.responsibilities}
                  onChange={(e) =>
                    dispatch(updateExperience({
                      id: exp.id,
                      field: 'responsibilities',
                      value: e.target.value,
                    }))
                  }
                  placeholder="• Led team of 5 engineers..."
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm"
                />
              </div>
            </div>
            <button
              type="button"
              onClick={() => dispatch(removeExperience(exp.id))}
              className="flex items-center gap-1 text-xs text-rose-500"
            >
              <FiTrash2 className="w-3 h-3" /> Remove
            </button>
          </div>
        )}
      />
    </SectionCard>
  );
};

export default ExperienceForm;
