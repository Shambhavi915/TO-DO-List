'use client'

import { AnimatePresence } from 'framer-motion'
import TaskItem from './TaskItem'

export default function TaskList({ tasks, onToggleComplete, onEditTask, onDeleteTask }) {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-lg mb-2">No tasks yet</div>
        <div className="text-gray-300 text-sm">Add a task above to get started!</div>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <AnimatePresence>
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggleComplete={onToggleComplete}
            onEditTask={onEditTask}
            onDeleteTask={onDeleteTask}
          />
        ))}
      </AnimatePresence>
    </div>
  )
}
