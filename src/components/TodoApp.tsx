'use client'

import { useState } from 'react'
import TodoForm from './TodoForm'
import TodoList from './TodoList'
import { Todo } from '@/types/todo'

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([])

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now(),
      text: text.trim(),
      completed: false,
      createdAt: new Date()
    }
    setTodos(prev => [...prev, newTodo])
  }

  const deleteTodo = (id: number) => {
    setTodos(prev => prev.filter(todo => todo.id !== id))
  }

  const toggleTodo = (id: number) => {
    setTodos(prev => 
      prev.map(todo => 
        todo.id === id 
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    )
  }

  const completedCount = todos.filter(todo => todo.completed).length
  const totalCount = todos.length

  return (
    <div className="space-y-6">
      <TodoForm onAddTodo={addTodo} />
      
      {totalCount > 0 && (
        <div className="text-sm text-gray-600 text-center">
          {completedCount} of {totalCount} tasks completed
        </div>
      )}
      
      <TodoList 
        todos={todos}
        onDeleteTodo={deleteTodo}
        onToggleTodo={toggleTodo}
      />
      
      {totalCount === 0 && (
        <div className="text-center text-gray-500 py-8">
          <p className="text-lg">No todos yet!</p>
          <p className="text-sm">Add your first task above to get started.</p>
        </div>
      )}
    </div>
  )
}