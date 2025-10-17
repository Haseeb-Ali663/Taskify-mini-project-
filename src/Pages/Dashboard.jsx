import React from "react";
import Header from "../Common/Header";
import { useTaskContext } from "../context/TaskContext";

export default function Dashboard() {
  const { tasks, deleteTask, clearTasks } = useTaskContext();

  return (
    <div>
      <Header />
      <div className=' w-[100%] flex justify-center items-center'>
        <div className='p-10 w-[65%]'>
          <h1 className='text-2xl font-bold my-1.5'>Dashboard</h1>
          <div className='flex items-center justify-between mb-4'>
            <h1 className='text-xl font-bold'>Total Tasks: {tasks.length}</h1>
            <button
              onClick={clearTasks}
              className='bg-red-500 text-white py-1 px-3 rounded-sm'>
              Clear All
            </button>
          </div>

          <div className='space-y-4'>
            {tasks.length === 0 && (
              <p className='text-gray-500'>No tasks added yet.</p>
            )}

            {tasks.map((task, index) => (
              <div
                key={task.id}
                className='bg-white p-4 rounded shadow flex items-center justify-between'>
                <div>
                  <h2 className='text-lg font-semibold'>Task {index + 1}:</h2>
                  <p className='font-medium'>{task.title}</p>
                  <p className='text-sm text-gray-500'>Due: {task.date}</p>
                </div>
                <div>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className='bg-red-400 text-white py-1 px-2 rounded-sm'>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
