import React from 'react'
import { Home, MessageSquare, CheckSquare, Users, Settings } from 'lucide-react'

export default function Sidebar(){
  return (
    <aside className="w-72 bg-white rounded-r-2xl p-6 h-screen sticky top-0 card-shadow flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-9 h-9 rounded-full bg-purple-200 flex items-center justify-center text-purple-700 font-bold">PM</div>
          <div>
            <div className="font-bold">Project M.</div>
          </div>
        </div>

        <nav className="space-y-3">
          <button className="flex items-center gap-3 w-full text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-50"><Home size={18}/> Home</button>
          <button className="flex items-center gap-3 w-full text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-50"><MessageSquare size={18}/> Messages</button>
          <button className="flex items-center gap-3 w-full text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-50"><CheckSquare size={18}/> Tasks</button>
          <button className="flex items-center gap-3 w-full text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-50"><Users size={18}/> Members</button>
          <button className="flex items-center gap-3 w-full text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-50"><Settings size={18}/> Settings</button>
        </nav>

        <div className="mt-8">
          <div className="uppercase text-xs text-gray-400 mb-2">My Projects</div>
          <ul className="space-y-2">
            <li className="flex items-center gap-3 bg-purple-50 text-purple-700 px-3 py-2 rounded-md font-semibold">• Mobile App</li>
            <li className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-50">Website Redesign</li>
            <li className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-50">Design System</li>
            <li className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-50">Wireframes</li>
          </ul>
        </div>
      </div>

      <div className="bg-gray-50 p-4 rounded-xl text-center">
        <div className="w-10 h-10 mx-auto rounded-full bg-yellow-200 mb-2"></div>
        <div className="font-semibold">Thoughts Time</div>
        <p className="text-xs text-gray-400 mt-1">We don't have any notice for you, till then you can share your thoughts with your peers.</p>
        <button className="mt-3 bg-yellow-400 px-3 py-1 rounded-lg text-sm font-medium">Write a message</button>
      </div>
    </aside>
  )
}
