import React from 'react'

export default function TaskCard({task, provided, snapshot}){
  const tagClass = task.priority === 'High' ? 'bg-red-100 text-red-600' : task.priority === 'Low' ? 'bg-yellow-100 text-yellow-600' : 'bg-green-100 text-green-600'
  return (
    <div
      ref={provided?.innerRef}
      {...(provided?.draggableProps || {})}
      {...(provided?.dragHandleProps || {})}
      className={`bg-white p-4 rounded-xl card-shadow border mb-4 ${snapshot?.isDragging ? 'ring-2 ring-purple-200' : ''}`}>
      <div className="flex justify-between items-start">
        <span className={`text-xs px-2 py-1 rounded ${tagClass}`}>{task.priority}</span>
        <div className="text-gray-400">•••</div>
      </div>

      <h3 className="font-semibold mt-3">{task.title}</h3>
      <p className="text-sm text-gray-500 mt-1">{task.description}</p>

      <div className="flex items-center justify-between mt-3 text-xs text-gray-400">
        <div className="flex -space-x-2 items-center">
          {task.assignees?.map((a, i) => (
            <img key={i} src={a} className="w-6 h-6 rounded-full border" alt="a" />
          ))}
        </div>
        <div className="flex gap-3">
          <div>{task.comments} comments</div>
          <div>{task.files} files</div>
        </div>
      </div>
    </div>
  )
}
