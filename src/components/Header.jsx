import React from 'react'
import { Search, Calendar, Bell } from 'lucide-react'

export default function Header(){
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-white rounded-b-2xl card-shadow">
      <div className="flex items-center gap-4 w-full">
        <div className="flex items-center bg-gray-100 rounded-lg px-3 py-2 w-2/4">
          <Search size={16} className="text-gray-400"/>
          <input className="bg-transparent ml-3 outline-none text-sm" placeholder="Search for anything..." />
        </div>

        <div className="ml-6 flex items-center gap-3">
          <button className="border px-3 py-2 rounded-lg text-sm">Filter</button>
          <button className="border px-3 py-2 rounded-lg text-sm">Today</button>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Calendar size={18} className="text-gray-500"/>
        <Bell size={18} className="text-gray-500"/>
        <div className="text-right">
          <div className="font-semibold">Palak Jain</div>
          <div className="text-xs text-gray-400">Rajasthan, India</div>
        </div>
        <img src="https://i.pravatar.cc/40" className="w-10 h-10 rounded-full" alt="user" />
      </div>
    </header>
  )
}
