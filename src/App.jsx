import { useState, useEffect } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Add from './components/Add'
import Notes from './components/Notes'
import './index.css'
import './App.css'

function App() {
  const [allTodo, setAllTodo] = useState(() => JSON.parse(localStorage.getItem('allTodo')) || [])

  useEffect(() => {
    localStorage.setItem('allTodo', JSON.stringify(allTodo))
  }, [allTodo])

  return (
    <>
      {/* Navbar */}
      <nav className="bg-gray-900 shadow-lg flex flex-row gap-6 p-4 text-white sticky top-0 z-50">
        <Link to="/notes" className="hover:text-indigo-400 transition">Notes</Link>
        <Link to="/add" className="hover:text-indigo-400 transition">Add Note</Link>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Notes allTodo={allTodo} setAllTodo={setAllTodo} />} />
        <Route path="/notes" element={<Notes allTodo={allTodo} setAllTodo={setAllTodo} />} />
        <Route path="/add" element={<Add allTodo={allTodo} setAllTodo={setAllTodo} />} />
      </Routes>
    </>
  )
}

export default App
