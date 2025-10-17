import React from "react";
import Header from "../Common/Header";
import { useTaskContext } from "../context/TaskContext";

export default function Setting() {
  const { tasks } = useTaskContext();
  return (
    <div>
      <Header />
      <div className='w-[100%] flex justify-center items-center'>
        <div className='p-10 w-[50%]'>
          <h1 className='text-2xl font-bold my-1.5'>Setting</h1>
          {tasks.length === 0 ? (
            <p className='text-gray-500'>No tasks saved.</p>
          ) : (
            <p className='text-lg font-semibold'>
              Current task saved: {tasks.length}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
