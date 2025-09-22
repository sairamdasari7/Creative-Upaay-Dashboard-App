import React from 'react'
import TaskCard from './TaskCard'
import { Droppable, Draggable } from 'react-beautiful-dnd'

export default function TaskColumn({column, tasks, index}){
  return (
    <div className="flex-1 bg-gray-50 rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <span className={`w-2 h-2 rounded-full ${column.color}`}></span>
          <div className="font-semibold">{column.title} <span className="text-gray-400 text-sm">({tasks.length})</span></div>
        </div>
      </div>

      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div ref={provided.innerRef} {...provided.droppableProps} className={`${snapshot.isDraggingOver ? 'bg-white/60' : ''} min-h-[200px]`}>
            {tasks.map((task, idx) => (
              <Draggable key={task.id} draggableId={task.id} index={idx}>
                {(providedDrag, snapshotDrag) => (
                  <TaskCard task={task} provided={providedDrag} snapshot={snapshotDrag} />
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  )
}
