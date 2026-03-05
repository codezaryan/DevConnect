import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Header() {
  return (
    <nav className="flex justify-between p-4 border-b border-gray-700 bg-gray-900">
      <nav className="flex items-center gap-4">
         <NavLink to={'/home'} className="text-xl font-bold text-white">DevTinder</NavLink>
         <NavLink to={'/ai'} className="text-xl font-bold text-fuchsia-400">DevAI</NavLink>
      </nav>
      <nav className="space-x-4">
        <NavLink to={'/home'} className="text-gray-300 hover:text-white">Home</NavLink>
        <NavLink to={'/ai'} className="text-gray-300 hover:text-white">AI Chat</NavLink>
        <NavLink to={'/login'} className="text-gray-300 hover:text-white">Login</NavLink>
      </nav>
    </nav>
  )
}

