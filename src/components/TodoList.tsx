'use client'

import TodoItem from './TodoItem'
import { Todo } from '@/types/todo'

interface TodoListProps {
  todos: Todo[]
  onDeleteTodo: (id: number) => void
  onToggleTodo: (id: number) => void
}

export default function TodoList({ todos, onDeleteTodo, onToggleTodo }: TodoListProps) {
  if (todos.length === 0) {
    return null
  }

  // Sort todos: incomplete first, then completed
  const sortedTodos = [...todos].sort((a, b) => {
    if (a.completed === b.completed) {
      return b.createdAt.getTime() - a.createdAt.getTime() // Newest first within same completion status
    }
    return a.completed ? 1 : -1 // Incomplete tasks first
  })

  return (
    <div className="space-y-2">
      <h2 className="text-lg font-semibold text-gray-700 mb-3">
        Tasks ({todos.length})
      </h2>
      <ul className="space-y-2">
        {sortedTodos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onDelete={onDeleteTodo}
            onToggle={onToggleTodo}
          />
        ))}
      </ul>
    </div>
  )
}