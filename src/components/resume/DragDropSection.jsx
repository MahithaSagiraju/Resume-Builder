import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { FiMenu } from 'react-icons/fi';

const DragDropSection = ({ items, onReorder, renderItem, droppableId }) => {
  const handleDragEnd = (result) => {
    if (!result.destination) return;
    const reordered = Array.from(items);
    const [removed] = reordered.splice(result.source.index, 1);
    reordered.splice(result.destination.index, 0, removed);
    onReorder(reordered);
  };

  if (!items?.length) return null;

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <Droppable droppableId={droppableId}>
        {(provided) => (
          <div
            {...provided.droppableProps}
            ref={provided.innerRef}
            className="space-y-3"
          >
            {items.map((item, index) => (
              <Draggable key={item.id} draggableId={item.id} index={index}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    className={`relative rounded-xl border transition-shadow ${
                      snapshot.isDragging
                        ? 'shadow-lg border-brand-400 bg-brand-50/50 dark:bg-brand-900/20'
                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50'
                    }`}
                  >
                    <div
                      {...provided.dragHandleProps}
                      className="absolute left-2 top-4 p-1 cursor-grab active:cursor-grabbing text-slate-400 hover:text-brand-500"
                      title="Drag to reorder"
                    >
                      <FiMenu className="w-4 h-4" />
                    </div>
                    <div className="pl-10 pr-4 py-4">{renderItem(item, index)}</div>
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
};

export default DragDropSection;
