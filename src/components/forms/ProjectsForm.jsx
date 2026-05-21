import { useDispatch, useSelector } from 'react-redux';
import { FiPlus, FiTrash2, FiFolder } from 'react-icons/fi';
import {
  addProject,
  updateProject,
  removeProject,
  reorderProjects,
} from '../../store/resumeSlice';
import SectionCard from './SectionCard';
import DragDropSection from '../resume/DragDropSection';

const ProjectsForm = () => {
  const projects = useSelector((state) => state.resume.projects);
  const dispatch = useDispatch();

  return (
    <SectionCard
      title="Projects"
      icon={FiFolder}
      action={
        <button
          type="button"
          onClick={() => dispatch(addProject())}
          className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium rounded-lg gradient-btn"
        >
          <FiPlus className="w-4 h-4" /> Add
        </button>
      }
    >
      <DragDropSection
        items={projects}
        droppableId="projects-list"
        onReorder={(items) => dispatch(reorderProjects(items))}
        renderItem={(proj) => (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="sm:col-span-2">
                <label className="text-xs text-slate-500 mb-1 block">Project Title *</label>
                <input
                  value={proj.title}
                  onChange={(e) =>
                    dispatch(updateProject({ id: proj.id, field: 'title', value: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs text-slate-500 mb-1 block">Description</label>
                <textarea
                  rows={2}
                  value={proj.description}
                  onChange={(e) =>
                    dispatch(updateProject({ id: proj.id, field: 'description', value: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-slate-500 mb-1 block">Technologies</label>
                <input
                  value={proj.technologies}
                  onChange={(e) =>
                    dispatch(updateProject({ id: proj.id, field: 'technologies', value: e.target.value }))
                  }
                  placeholder="React, Node.js"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-slate-500 mb-1 block">GitHub Link</label>
                <input
                  value={proj.github}
                  onChange={(e) =>
                    dispatch(updateProject({ id: proj.id, field: 'github', value: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs text-slate-500 mb-1 block">Live Link</label>
                <input
                  value={proj.liveLink}
                  onChange={(e) =>
                    dispatch(updateProject({ id: proj.id, field: 'liveLink', value: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm"
                />
              </div>
            </div>
            <button
              type="button"
              onClick={() => dispatch(removeProject(proj.id))}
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

export default ProjectsForm;
