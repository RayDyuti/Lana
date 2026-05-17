import React from 'react'
import { NavLink,Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div>
      <nav className="flex justify-between items-center px-9 mx-2 py-4">
        <div className="text-lg font-bold">LANA</div>
        <ul className="flex space-x-6">
          <li>

          <NavLink to="/Home" className={({ isActive }) =>
                                        `block py-2 pr-4 pl-3 duration-200 ${isActive ? "text-red-400" : "text-white"} border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 hover:text-orange-700 lg:p-0`
                                    }  >  
          Home
            </NavLink>
          </li>
          <li>
  
          <NavLink to="/Learning" className={({ isActive }) =>
                                        `block py-2 pr-4 pl-3 duration-200 ${isActive ? "text-red-400" : "text-white"} border-b hover:underline border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 hover:text-orange-700 lg:p-0`
                                    }>  
          Learning
            </NavLink>
          </li>
          <li>

          <NavLink to="/Quiz" className={({ isActive }) =>
                                        `block py-2 pr-4 pl-3 duration-200 ${isActive ? "text-red-400" : "text-white"} border-b hover:underline border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 hover:text-orange-700 lg:p-0`
                                    }  >  
          Quiz
            </NavLink>
          </li>
          <li>

          <NavLink to="/ObjectRecognition" className={({ isActive }) =>
                                        `block py-2 pr-4 pl-3 duration-200 ${isActive ? "text-red-400" : "text-white"} border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 hover:text-orange-700 lg:p-0`
                                    }  >  
          ObjectRecognition
            </NavLink>
          </li>
          <li>
          <NavLink to="/Profile" className={({ isActive }) =>
                                        `block py-2 pr-4 pl-3 duration-200 ${isActive ? "text-red-400" : "text-white"} border-b hover:underline border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 hover:text-orange-700 lg:p-0`
                                    }>  
          Profile
            </NavLink>
          </li>
        </ul>
      </nav>
    </div>
  )
}

export default Navbar
