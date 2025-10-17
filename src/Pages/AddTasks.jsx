import React, { useState } from "react";
import Header from "../Common/Header";
import { useNavigate } from "react-router-dom";
import { useTaskContext } from "../context/TaskContext";

export default function AddTasks() {
  const navigate = useNavigate();
  const { addTask } = useTaskContext();
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");

  const handleAddTask = (e) => {
    // If called as a form submit handler, prevent page reload
    if (e && e.preventDefault) e.preventDefault();

    if (!title.trim()) {
      alert("Please enter a task title!");
      return;
    }

    const taskDate = date || "No Due Date";

    addTask({ title: title.trim(), date: taskDate });

    // Clear inputs after adding
    setTitle("");
    setDate("");

    navigate("/");
  };

  return (
    <div className=''>
      <Header />
      <div className='w-[100%]  flex justify-center items-center mt-10 p-10'>
        <div className='w-[50%]'>
          <h1 className='text-2xl font-bold my-1.5'>Add Task</h1>
          <form onSubmit={handleAddTask}>
            <div>
              <h3 className='my-1.5'>Title</h3>
              <input
                type='text'
                placeholder='Task Title'
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className='w-[100%] mb-1.5 px-2 h-[35px] border rounded-sm'
              />
            </div>
            <div>
              <h3 className='my-1.5'>Due date</h3>
              <input
                type='date'
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className='w-[100%] mb-1.5 px-2 h-[35px] border rounded-sm'
              />
            </div>
            <button
              type='submit'
              className='bg-blue-500 text-white py-1.5 px-3 rounded-sm'>
              Add
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
