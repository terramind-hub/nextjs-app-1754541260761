'use client'

import { CheckIcon, TrashIcon } from '@heroicons/react/24/outline'
import { CheckIcon as CheckIconSolid } from '@heroicons/react/24/solid'
import { Todo } from '@/types/todo'

interface TodoItemProps {
  todo: Todo
  onDelete: (id: number) => void
  onToggle: (id: number) => void
}

export default function TodoItem({ todo, onDelete, onToggle }: TodoItemProps) {
  return (
    <li className={`flex items-center gap-3 p-3 border rounded-lg transition-all ${
      todo.completed 
        ? 'bg-gray-50 border-gray-200' 
        : 'bg-white border-gray-300 hover:border-gray-400'
    }`}>
      <button
        onClick={() => onToggle(todo.id)}
        className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
          todo.completed
            ? 'bg-green-500 border-green-500 text-white'
            : 'border-gray-300 hover:border-green-400'
        }`}
        aria-label={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
      >
        {todo.completed ? (
          <CheckIconSolid className="h-4 w-4" />
        ) : (
          <CheckIcon className="h-4 w-4 opacity-0 group-hover:opacity-50" />
        )}
      </button>
      
      <span className={`flex-1 text-left ${
        todo.completed 
          ? 'line-through text-gray-500' 
          : 'text-gray-800'
      }`}>
        {todo.text}
      </span>
      
      <button
        onClick={() => onDelete(todo.id)}
        className="flex-shrink-0 p-1 text-gray-400 hover:text-red-500 transition-colors"
        aria-label="Delete task"
      >
        <TrashIcon className="h-5 w-5" />
      </button>
    </li>
  )
}