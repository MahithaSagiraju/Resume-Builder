import { useDispatch, useSelector } from 'react-redux';
import { FiPlus, FiTrash2, FiAward } from 'react-icons/fi';
import {
  addSkill,
  updateSkill,
  removeSkill,
  reorderSkills,
} from '../../store/resumeSlice';
import SectionCard from './SectionCard';
import DragDropSection from '../resume/DragDropSection';

const SKILL_LEVELS = ['', 'Beginner', 'Intermediate', 'Advanced', 'Expert'];

const SkillsForm = () => {
  const skills = useSelector((state) => state.resume.skills);
  const dispatch = useDispatch();

  return (
    <SectionCard
      title="Skills"
      icon={FiAward}
      action={
        <button
          type="button"
          onClick={() => dispatch(addSkill())}
          className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium rounded-lg gradient-btn"
        >
          <FiPlus className="w-4 h-4" /> Add
        </button>
      }
    >
      <DragDropSection
        items={skills}
        droppableId="skills-list"
        onReorder={(items) => dispatch(reorderSkills(items))}
        renderItem={(skill) => (
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
            <div className="sm:col-span-6">
              <label className="text-xs text-slate-500 mb-1 block">Skill Name *</label>
              <input
                value={skill.name}
                onChange={(e) =>
                  dispatch(updateSkill({ id: skill.id, field: 'name', value: e.target.value }))
                }
                placeholder="e.g. React"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm"
              />
            </div>
            <div className="sm:col-span-4">
              <label className="text-xs text-slate-500 mb-1 block">Level (optional)</label>
              <select
                value={skill.level}
                onChange={(e) =>
                  dispatch(updateSkill({ id: skill.id, field: 'level', value: e.target.value }))
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm"
              >
                {SKILL_LEVELS.map((l) => (
                  <option key={l} value={l}>
                    {l || 'Select level'}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2 flex justify-end">
              <button
                type="button"
                onClick={() => dispatch(removeSkill(skill.id))}
                className="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-lg"
                aria-label="Remove skill"
              >
                <FiTrash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      />
      {skills.length === 0 && (
        <p className="text-sm text-slate-500 text-center py-4">No skills added yet.</p>
      )}
    </SectionCard>
  );
};

export default SkillsForm;
