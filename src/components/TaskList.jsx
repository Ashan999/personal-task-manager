import TaskItem from './TaskItem.jsx'

function TaskList({ tasks, onToggleComplete, onDeleteTask }) {
  // Empty message eka
  if (tasks.length === 0) {
    return (
      <p className="text-center text-gray-500 py-8">
        No tasks found. Try adding one above!
      </p>
    )
  }

  return (
    <ul className="flex flex-col gap-2">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggleComplete={onToggleComplete}
          onDeleteTask={onDeleteTask}
        />
      ))}
    </ul>
  )
}

export default TaskList
