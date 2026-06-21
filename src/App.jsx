import { useState, useEffect } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import TaskForm from './components/TaskForm.jsx'
import TaskList from './components/TaskList.jsx'
import SearchBar from './components/SearchBar.jsx'
import FilterButtons from './components/FilterButtons.jsx'

function App() {
  // Task tika store karanawa
  const [tasks, setTasks] = useState([])

  // Search text eka
  const [searchTerm, setSearchTerm] = useState('')

  // Filter eka
  const [filter, setFilter] = useState('All')

  // Loading status eka
  const [loading, setLoading] = useState(true)

  // API eken data load karanawa
  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks')

    if (savedTasks) {
      setTasks(JSON.parse(savedTasks))
      setLoading(false)
    } else {
      fetch('https://jsonplaceholder.typicode.com/todos')
        .then((response) => response.json())
        .then((data) => {
          const firstFive = data.slice(0, 5)

          // Student task names
          const studentTasks = [
            'Submit assignment',
            'Attend online lecture',
            'Complete weekly report',
            'Study for ICT exam',
            'Prepare presentation',
          ]

          const apiTasks = firstFive.map((item, index) => ({
            id: item.id,
            title: studentTasks[index],
            completed: item.completed,
            priority: 'Medium',
          }))

          setTasks(apiTasks)
          setLoading(false)
        })
        .catch((error) => {
          console.error('Error fetching tasks from API:', error)
          setLoading(false)
        })
    }
  }, [])

  // Task tika save karanawa
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))

    // Title eka update karanawa
    const pendingCount = tasks.filter((task) => !task.completed).length
    document.title = `Task Manager (${pendingCount} pending)`
  }, [tasks])

  // New task add karanawa
  const handleAddTask = (newTask) => {
    setTasks((prevTasks) => [newTask, ...prevTasks])
  }

  // Task status maru karanawa
  const handleToggleComplete = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  // Task delete karanawa
  const handleDeleteTask = (id) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id))
  }

  // Search karanawa
  let visibleTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Filter apply karanawa
  if (filter === 'Completed') {
    visibleTasks = visibleTasks.filter((task) => task.completed)
  } else if (filter === 'Pending') {
    visibleTasks = visibleTasks.filter((task) => !task.completed)
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Header
        appTitle="Personal Task Manager"
        studentName="Ashan Virantha"
        regNumber="PSBUC/DIP/ICT/SL/26/LC/0020"
        description="A simple React application to add, search, filter, and manage your daily personal tasks."
      />

      <main className="max-w-4xl mx-auto w-full px-4 py-8 flex-1">
        <TaskForm onAddTask={handleAddTask} />

        <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

        <FilterButtons currentFilter={filter} onFilterChange={setFilter} />

        {loading ? (
          <p className="text-center text-gray-500 py-8">Loading tasks...</p>
        ) : (
          <TaskList
            tasks={visibleTasks}
            onToggleComplete={handleToggleComplete}
            onDeleteTask={handleDeleteTask}
          />
        )}
      </main>

      <Footer year={new Date().getFullYear()} />
    </div>
  )
}

export default App
