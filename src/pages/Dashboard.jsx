import React, { useMemo, useState } from 'react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import TaskColumn from '../components/TaskColumn'
import AddTaskModal from '../components/AddTaskModal'
import { useSelector, useDispatch } from 'react-redux'
import { DragDropContext } from 'react-beautiful-dnd'
import { moveTask } from '../redux/taskSlice'

export default function Dashboard(){
  const tasksState = useSelector(s => s.tasks)
  const dispatch = useDispatch()
  const [modalOpen, setModalOpen] = useState(false)
  const [defaultColumn, setDefaultColumn] = useState('todo')

  const columns = tasksState.columns
  const tasks = tasksState.tasks

  const columnsWithTasks = useMemo(() => {
    return Object.values(columns).map(col => ({ ...col, tasks: col.taskIds.map(id => tasks[id]) }))
  }, [columns, tasks])

  function onDragEnd(result){
    const { destination, source, draggableId } = result
    if (!destination) return
    if (destination.droppableId === source.droppableId && destination.index === source.index) return
    dispatch(moveTask({ source, destination, draggableId }))
  }

  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />

        <main className="p-6 overflow-auto">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold">Mobile App</h1>
            <div className="flex items-center gap-3">
              <button onClick={() => { setDefaultColumn('todo'); setModalOpen(true) }} className="bg-purple-600 text-white px-4 py-2 rounded-md">+ Add Task</button>
              <button className="border px-3 py-2 rounded-md">Share</button>
            </div>
          </div>

          <DragDropContext onDragEnd={onDragEnd}>
            <div className="flex gap-6">
              {tasksState.columnOrder.map(colId => {
                const col = tasksState.columns[colId]
                const colTasks = col.taskIds.map(id => tasksState.tasks[id])
                return (
                  <TaskColumn key={col.id} column={col} tasks={colTasks} />
                )
              })}
            </div>
          </DragDropContext>
        </main>
      </div>

      <AddTaskModal open={modalOpen} onClose={() => setModalOpen(false)} defaultColumn={defaultColumn} />
    </div>
  )
}
