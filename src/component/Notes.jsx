import { useState } from "react"

function Notes({ allTodo, setAllTodo }) {
  const [editId, setEditId] = useState(null)
  const [editValue, setEditValue] = useState({ title: "", desc: "" })

  
  const completedCount = allTodo.filter(note => note.completed).length
  const notCompletedCount = allTodo.length - completedCount

  function saveEdit(id) {
    setAllTodo(prev =>
      prev.map(note =>
        note.id === id
          ? { ...note, title: editValue.title, desc: editValue.desc, updatedAt: new Date().toLocaleString() }
          : note
      )
    )
    setEditId(null)
  }

  function cancelEdit() {
    setEditId(null)
  }

  function deleteNote(id) {
    setAllTodo(prev => prev.filter(note => note.id !== id))
  }

  function toggle(id) {
    setAllTodo(prev =>
      prev.map(note =>
        note.id === id ? { ...note, completed: !note.completed } : note
      )
    )
  }

  return (
    <div className="p-6 w-full min-h-screen bg-gradient-to-br from-[#0d0e0b] to-[#1a1b17]">
      {allTodo.length === 0 ? (
        <div className="flex items-center justify-center min-h-screen">
          <h1 className="text-3xl font-semibold text-white">No Notes Yet</h1>
        </div>
      ) : (
        <>
         
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-white">Your Notes</h2>
            <div className="flex gap-4 text-sm">
              <span className="px-3 py-1 rounded bg-green-600 text-white">
                Completed: {completedCount}
              </span>
              <span className="px-3 py-1 rounded bg-red-600 text-white">
                Pending: {notCompletedCount}
              </span>
            </div>
          </div>

          
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {allTodo.map(note => (
              <div
                key={note.id}
                className="p-5 rounded-xl bg-[#111213]/80 backdrop-blur-md transition"
                style={{
                  boxShadow: "0px 4px 15px rgba(255,255,255,0.1), 0px 2px 10px rgba(255,255,255,0.1)"
                }}
              >
                {note.id === editId ? (
                  <>
                    <input
                      type="text"
                      placeholder="Title"
                      className="w-full bg-white/90 text-black border border-gray-300 rounded-lg px-3 py-2 mb-3 focus:ring-2 focus:ring-indigo-400 focus:outline-none shadow-sm"
                      onChange={e =>
                        setEditValue(prev => ({ ...prev, title: e.target.value }))
                      }
                      defaultValue={note.title}
                    />
                    <textarea
                      placeholder="Description"
                      className="w-full bg-white/90 text-black border border-gray-300 rounded-lg px-3 py-2 mb-3 focus:ring-2 focus:ring-indigo-400 focus:outline-none shadow-sm"
                      onChange={e =>
                        setEditValue(prev => ({ ...prev, desc: e.target.value }))
                      }
                      defaultValue={note.desc}
                    ></textarea>
                    <div className="flex gap-2">
                      <button
                        className="bg-indigo-600 text-white px-3 py-1 rounded-lg hover:bg-indigo-700"
                        onClick={() => saveEdit(note.id)}
                      >
                        Save
                      </button>
                      <button
                        className="bg-gray-400 text-white px-3 py-1 rounded-lg hover:bg-gray-500"
                        onClick={cancelEdit}
                      >
                        Cancel
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <h1
                      className={`font-semibold text-[25px] ${
                        note.completed ? "line-through text-gray-400" : "text-white"
                      }`}
                    >
                      {note.title}
                    </h1>
                    <p className="text-gray-300 text-[15px] mt-1">{note.desc}</p>
                    <p className="text-xs text-gray-400 mt-2">
                      Created: {note.createdAt}
                    </p>
                    {note.updatedAt && (
                      <p className="text-xs text-gray-500">Updated: {note.updatedAt}</p>
                    )}

                    <div className="flex items-center gap-3 mt-4">
                      <input
                        type="checkbox"
                        checked={note.completed}
                        onChange={() => toggle(note.id)}
                        className="w-4 h-4 accent-indigo-600"
                      />
                      <p className="text-sm text-gray-400">Completed</p>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <button
                        onClick={() => {
                          setEditId(note.id)
                          setEditValue({ title: note.title, desc: note.desc })
                        }}
                        className="bg-yellow-400 text-black px-3 py-1 rounded-lg hover:bg-yellow-500"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteNote(note.id)}
                        className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600"
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default Notes
