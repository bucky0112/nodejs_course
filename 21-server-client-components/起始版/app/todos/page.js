import Link from 'next/link'
import { getTodos } from '@/lib/todos'

// app/todos/page.js 對應網址 /todos
export default async function TodosPage() {
  const todos = await getTodos()

  return (
    <>
      <h1>待辦清單</h1>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <Link href={`/todos/${todo.id}`}>{todo.title}</Link>
          </li>
        ))}
      </ul>
    </>
  )
}
