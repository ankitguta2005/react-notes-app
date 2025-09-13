import { useState } from 'react'

function Add({ allTodo, setAllTodo }) {
  const [singleTodo, setSingleTodo] = useState({ title: "", desc: "" })

  function addTask() {
    if (!singleTodo.title.trim()) return

    const newNote = {
      ...singleTodo,
      id: Date.now(),
      completed: false,
      createdAt: new Date().toLocaleString()
    }
    setAllTodo([...allTodo, newNote])
    setSingleTodo({ title: "", desc: "" })
  }

  return (
    <div className="flex flex-col gap-4 items-center justify-center min-h-screen bg-gradient-to-br from-[#0d0e0b] to-[#1a1b17]">
      <input
        type="text"
        className="w-[60vw] sm:w-[40vw] p-2 bg-white/90 text-black border border-gray-300 rounded-lg text-center focus:ring-2 focus:ring-indigo-400 focus:outline-none"
        placeholder="Title"
        value={singleTodo.title}
        onChange={(e) =>
          setSingleTodo(prev => ({ ...prev, title: e.target.value }))
        }
      />
      <textarea
        className="w-[60vw] sm:w-[40vw] p-2 bg-white/90 text-black border border-gray-300 rounded-lg text-center focus:ring-2 focus:ring-indigo-400 focus:outline-none"
        placeholder="Description"
        value={singleTodo.desc}
        onChange={(e) =>
          setSingleTodo(prev => ({ ...prev, desc: e.target.value }))
        }
      ></textarea>
      <button
        id="btn"
        className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg shadow-md"
        onClick={addTask}
      >
        Add Note
      </button>
    </div>
  )
}

export default Add
