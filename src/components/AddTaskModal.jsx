import React, { useState } from 'react'
import { Dialog } from '@headlessui/react'
import { useDispatch } from 'react-redux'
import { addTask } from '../redux/taskSlice'

export default function AddTaskModal({open, onClose, defaultColumn}){
  const dispatch = useDispatch()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('Low')

  function handleAdd(){
    if (!title) return
    dispatch(addTask(defaultColumn, { title, description, priority, assignees: ['https://i.pravatar.cc/40?img=6'] }))
    setTitle('')
    setDescription('')
    onClose()
  }

  return (
    <Dialog open={open} onClose={onClose} className="fixed z-50 inset-0 flex items-center justify-center">
      <div className="fixed inset-0 bg-black/30" aria-hidden></div>
      <div className="bg-white rounded-xl p-6 z-10 w-[420px]">
        <Dialog.Title className="text-lg font-semibold">Add Task</Dialog.Title>
        <div className="mt-4 space-y-3">
          <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full border px-3 py-2 rounded" placeholder="Task title" />
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="w-full border px-3 py-2 rounded" placeholder="Short description" />
          <select value={priority} onChange={(e) => setPriority(e.target.value)} className="w-full border px-3 py-2 rounded">
            <option>Low</option>
            <option>High</option>
            <option>Completed</option>
          </select>
        </div>
        <div className="mt-4 flex justify-end gap-3">
          <button onClick={onClose} className="px-3 py-2 rounded border">Cancel</button>
          <button onClick={handleAdd} className="px-4 py-2 rounded bg-purple-600 text-white">Add</button>
        </div>
      </div>
    </Dialog>
  )
}
