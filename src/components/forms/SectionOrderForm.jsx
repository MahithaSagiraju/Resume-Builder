import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { useDispatch, useSelector } from 'react-redux';
import { FiMenu, FiLayers } from 'react-icons/fi';
import { reorderSections } from '../../store/resumeSlice';
import { SECTION_LABELS } from '../../utils/constants';
import SectionCard from './SectionCard';

const SectionOrderForm = () => {
  const sectionOrder = useSelector((state) => state.resume.sectionOrder);
  const dispatch = useDispatch();

  const handleDragEnd = (result) => {
    if (!result.destination) return;
    const items = Array.from(sectionOrder);
    const [removed] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, removed);
    dispatch(reorderSections(items));
  };

  return (
    <SectionCard title="Section Order" icon={FiLayers}>
      <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
        Drag to reorder sections on your resume preview.
      </p>
      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="section-order">
          {(provided) => (
            <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-2">
              {sectionOrder.map((key, index) => (
                <Draggable key={key} draggableId={key} index={index}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl border ${
                        snapshot.isDragging
                          ? 'border-brand-400 bg-brand-50 dark:bg-brand-900/20'
                          : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50'
                      }`}
                    >
                      <span {...provided.dragHandleProps} className="cursor-grab text-slate-400">
                        <FiMenu className="w-4 h-4" />
                      </span>
                      <span className="text-sm font-medium">
                        {SECTION_LABELS[key] || key}
                      </span>
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </SectionCard>
  );
};

export default SectionOrderForm;
