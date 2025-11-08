'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import TaskInput from './components/TaskInput'
import TaskList from './components/TaskList'
import FilterButtons from './components/FilterButtons'

export default function Home() {
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    const savedTasks = localStorage.getItem('todo-tasks')
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks))
      } catch (error) {
        console.error('Error parsing saved tasks:', error)
      }
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('todo-tasks', JSON.stringify(tasks))
  }, [tasks])

  const generateId = () => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2)
  }

  const addTask = (text) => {
    const newTask = {
      id: generateId(),
      text,
      completed: false,
      createdAt: new Date().toISOString()
    }
    setTasks(prevTasks => [newTask, ...prevTasks])
  }

  const toggleComplete = (id) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  const editTask = (id, newText) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === id ? { ...task, text: newText } : task
      )
    )
  }

  const deleteTask = (id) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id))
  }

  const getFilteredTasks = () => {
    switch (filter) {
      case 'active':
        return tasks.filter(task => !task.completed)
      case 'completed':
        return tasks.filter(task => task.completed)
      default:
        return tasks
    }
  }

  const incompleteCount = tasks.filter(task => !task.completed).length

  const filteredTasks = getFilteredTasks()

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl shadow-xl p-8"
        >
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">To-Do List</h1>
            <p className="text-gray-600">
              {incompleteCount === 0 
                ? 'All tasks completed! 🎉' 
                : `${incompleteCount} task${incompleteCount !== 1 ? 's' : ''} remaining`
              }
            </p>
          </div>

          {/* Task Input */}
          <TaskInput onAddTask={addTask} />

          {/* Filter Buttons */}
          {tasks.length > 0 && (
            <FilterButtons currentFilter={filter} onFilterChange={setFilter} />
          )}

          {/* Task List */}
          <TaskList
            tasks={filteredTasks}
            onToggleComplete={toggleComplete}
            onEditTask={editTask}
            onDeleteTask={deleteTask}
          />

          {/* Footer Stats */}
          {tasks.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mt-8 pt-6 border-t border-gray-200 text-center text-sm text-gray-500"
            >
              <div className="flex justify-center gap-6">
                <span>Total: {tasks.length}</span>
                <span>Active: {tasks.filter(t => !t.completed).length}</span>
                <span>Completed: {tasks.filter(t => t.completed).length}</span>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
