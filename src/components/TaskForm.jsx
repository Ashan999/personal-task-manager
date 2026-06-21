import { useState } from 'react'

function TaskForm({ onAddTask }) {
  // Input value eka
  const [title, setTitle] = useState('')

  // Priority eka
  const [priority, setPriority] = useState('Low')

  // Error message eka
  const [error, setError] = useState('')

  // Form submit karanawa
  const handleSubmit = (e) => {
    e.preventDefault()

    // Title eka check karanawa
    if (title.trim() === '') {
      setError('Task title is required. Please enter a task before adding.')
      return
    }

    // New task hadanawa
    const newTask = {
      id: Date.now(),
      title: title.trim(),
      priority: priority,
      completed: false,
    }

    onAddTask(newTask)

    // Form eka reset karanawa
    setTitle('')
    setPriority('Low')
    setError('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-lg shadow p-4 mb-6 flex flex-col sm:flex-row gap-3"
    >
      <div className="flex-1">
        <input
          type="text"
          placeholder="Enter a task title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
      </div>

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      <button
        type="submit"
        className="bg-blue-700 hover:bg-blue-800 text-white font-semibold px-5 py-2 rounded-md transition-colors"
      >
        Add Task
      </button>
    </form>
  )
}

export default TaskForm
