import { useDispatch, useSelector } from 'react-redux';
import { FiPlus, FiTrash2, FiBook } from 'react-icons/fi';
import {
  addEducation,
  updateEducation,
  removeEducation,
  reorderEducation,
} from '../../store/resumeSlice';
import SectionCard from './SectionCard';
import DragDropSection from '../resume/DragDropSection';

const EducationForm = () => {
  const education = useSelector((state) => state.resume.education);
  const dispatch = useDispatch();

  return (
    <SectionCard
      title="Education"
      icon={FiBook}
      action={
        <button
          type="button"
          onClick={() => dispatch(addEducation())}
          className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium rounded-lg gradient-btn"
        >
          <FiPlus className="w-4 h-4" /> Add
        </button>
      }
    >
      <DragDropSection
        items={education}
        droppableId="education-list"
        onReorder={(items) => dispatch(reorderEducation(items))}
        renderItem={(edu) => (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-slate-500 mb-1 block">School / College *</label>
                <input
                  value={edu.school}
                  onChange={(e) =>
                    dispatch(updateEducation({ id: edu.id, field: 'school', value: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-slate-500 mb-1 block">Degree *</label>
                <input
                  value={edu.degree}
                  onChange={(e) =>
                    dispatch(updateEducation({ id: edu.id, field: 'degree', value: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-slate-500 mb-1 block">Branch / Specialization</label>
                <input
                  value={edu.branch}
                  onChange={(e) =>
                    dispatch(updateEducation({ id: edu.id, field: 'branch', value: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-slate-500 mb-1 block">CGPA / Percentage</label>
                <input
                  value={edu.grade}
                  onChange={(e) =>
                    dispatch(updateEducation({ id: edu.id, field: 'grade', value: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-slate-500 mb-1 block">Start Year</label>
                <input
                  value={edu.startYear}
                  onChange={(e) =>
                    dispatch(updateEducation({ id: edu.id, field: 'startYear', value: e.target.value }))
                  }
                  placeholder="2018"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-slate-500 mb-1 block">End Year</label>
                <input
                  value={edu.endYear}
                  onChange={(e) =>
                    dispatch(updateEducation({ id: edu.id, field: 'endYear', value: e.target.value }))
                  }
                  placeholder="2022"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm"
                />
              </div>
            </div>
            <button
              type="button"
              onClick={() => dispatch(removeEducation(edu.id))}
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

export default EducationForm;
