import React from "react";
import { Link, NavLink } from "react-router-dom";

export default function Header() {
  const [active, setActive] = React.useState("");

  return (
    <div>
      <nav className='w-[100%] border-b-2 border-blue-300 flex justify-between items-center px-5 py-3'>
        <div className='text-3xl font-bold text-blue-500'>Taskify</div>
        <ul className='list-none flex gap-[20px] justify-center m-0 p-0'>
          <li>
            <NavLink
              to='/'
              end
              className={({ isActive }) =>
                `font-bold hover:text-blue-500 ${
                  isActive ? "text-blue-500" : ""
                }`
              }>
              Dashboard
            </NavLink>
          </li>

          <li>
            <NavLink
              to='/addtask'
              className={({ isActive }) =>
                `font-bold hover:text-blue-500 ${
                  isActive ? "text-blue-500" : ""
                }`
              }>
              Add Task
            </NavLink>
          </li>

          <li>
            <NavLink
              to='/setting'
              className={({ isActive }) =>
                `font-bold hover:text-blue-500 ${
                  isActive ? "text-blue-500" : ""
                }`
              }>
              Setting
            </NavLink>
          </li>
        </ul>
      </nav>
    </div>
  );
}
