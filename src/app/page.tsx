import TodoApp from '@/components/TodoApp'

export default function Home() {
  return (
    <main className="container mx-auto max-w-2xl p-6">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          My Todo App
        </h1>
        <TodoApp />
      </div>
    </main>
  )
}