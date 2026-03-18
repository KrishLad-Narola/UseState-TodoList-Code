import React, { useState } from 'react'

function TodoApp() {
  const [task, setTask] = useState([]);
  const [list, setList] = useState("");

  const AddTask = () => {
    if (list.trim() !== "") {
      setTask(prev => [...prev, list]);
      setList("");
    }
  };

  const DeleteTask = (index) => {
    const updatedTasks = task.filter((_, i) => i !== index);
    setTask(updatedTasks);
  };

  return (
    <div className='flex flex-col w-full m-auto justify-center items-center p-20'>

      <h2 className='text-3xl text-blue-500 p-4'>Todo Add Task</h2>

      <input className='w-full mt-4 mb-4 border rounded-md px-3 py-2'
        value={list} onChange={(e) => setList(e.target.value)} placeholder='Enter the task'/>

      <button className="bg-slate-800 text-white px-4 py-2 rounded-md"onClick={AddTask}>ADD</button>

      <ol className='p-4 mt-4'>
        {task.map((item, index) => (
          <li key={index} className="flex justify-between items-center mb-2">
            {index + 1} . {item}
            <button className="ml-4 bg-red-500 text-white px-2 py-1 rounded" onClick={() => DeleteTask(index)}>
              DELETE
            </button>
          </li>
        ))}
      </ol>

    </div>
  );
}

export default TodoApp;