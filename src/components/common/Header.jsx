import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Header() {
  return (
    <nav className="flex justify-between p-4 border-b border-gray-700">
      <nav className="">
         <NavLink to={'/'}>DevTinder</NavLink>
      </nav>
      <nav className="space-x-4">
      {/* <NavLink>DevTinder</NavLink>
      <NavLink>DevTinder</NavLink>
      <NavLink>DevTinder</NavLink> */}
      <NavLink to={'/login'}>Login</NavLink>
      </nav>
    </nav>
  )
}
