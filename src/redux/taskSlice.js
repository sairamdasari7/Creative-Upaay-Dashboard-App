import { createSlice, nanoid } from '@reduxjs/toolkit'
import { loadState, saveState } from '../utils/localStorage'

const initial = loadState('upaay_tasks', null)

const initialState = initial || {
  columns: {
    todo: {
      id: 'todo',
      title: 'To Do',
      color: 'bg-purple-400',
      taskIds: ['task-1','task-2']
    },
    inprogress: {
      id: 'inprogress',
      title: 'On Progress',
      color: 'bg-orange-400',
      taskIds: ['task-3']
    },
    done: {
      id: 'done',
      title: 'Done',
      color: 'bg-green-400',
      taskIds: ['task-4']
    }
  },
  columnOrder: ['todo','inprogress','done'],
  tasks: {
    'task-1': { id: 'task-1', title: 'Brainstorming', description: "Brainstorming brings team members' diverse experience into play.", priority: 'Low', assignees: ['https://i.pravatar.cc/40?img=1','https://i.pravatar.cc/40?img=2'], comments: 12, files: 0},
    'task-2': { id: 'task-2', title: 'Research', description: 'User research helps you to create an optimal product for users.', priority: 'High', assignees: ['https://i.pravatar.cc/40?img=3'], comments: 10, files:3},
    'task-3': { id: 'task-3', title: 'Wireframes', description: 'Low fidelity wireframes include the most basic content and visuals.', priority: 'High', assignees: ['https://i.pravatar.cc/40?img=4'], comments: 6, files:1},
    'task-4': { id: 'task-4', title: 'Design System', description: 'It just needs to adapt the UI from what you did before', priority: 'Completed', assignees: ['https://i.pravatar.cc/40?img=5'], comments: 5, files:2},
  }
}

const slice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: {
      reducer(state, action) {
        const { columnId, task } = action.payload
        state.tasks[task.id] = task
        state.columns[columnId].taskIds.unshift(task.id)
        saveState('upaay_tasks', state)
      },
      prepare(columnId, { title, description, priority, assignees }) {
        const id = 'task-' + nanoid()
        return { payload: { columnId, task: { id, title, description, priority, assignees, comments:0, files:0 } } }
      }
    },
    moveTask(state, action) {
      const { source, destination, draggableId } = action.payload
      if (!destination) return
      // remove from source
      const sourceList = state.columns[source.droppableId].taskIds
      sourceList.splice(source.index, 1)
      // insert into destination
      const destList = state.columns[destination.droppableId].taskIds
      destList.splice(destination.index, 0, draggableId)
      saveState('upaay_tasks', state)
    },
    reorderColumn(state, action) {
      state.columnOrder = action.payload
      saveState('upaay_tasks', state)
    }
  }
})

export const { addTask, moveTask, reorderColumn } = slice.actions
export default slice.reducer
