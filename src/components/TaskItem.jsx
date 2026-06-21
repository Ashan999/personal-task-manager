function TaskItem({ task, onToggleComplete, onDeleteTask }) {
  // Priority colors
  const priorityColors = {
    Low: 'bg-green-100 text-green-700',
    Medium: 'bg-yellow-100 text-yellow-700',
    High: 'bg-red-100 text-red-700',
  }

  return (
    <li className="flex items-center justify-between bg-white rounded-md shadow-sm px-4 py-3">
      <div className="flex items-center gap-3 flex-1">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleComplete(task.id)}
          className="h-5 w-5 accent-blue-700 cursor-pointer"
        />

        <span
          className={`flex-1 ${
            task.completed ? 'line-through text-gray-400' : 'text-gray-800'
          }`}
        >
          {task.title}
        </span>

        <span
          className={`text-xs font-semibold px-2 py-1 rounded-full ${priorityColors[task.priority]}`}
        >
          {task.priority}
        </span>
      </div>

      <button
        onClick={() => onDeleteTask(task.id)}
        className="ml-4 text-red-600 hover:text-red-800 text-sm font-medium"
      >
        Delete
      </button>
    </li>
  )
}

export default TaskItem
