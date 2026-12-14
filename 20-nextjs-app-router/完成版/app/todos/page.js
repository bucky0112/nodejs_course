import Link from 'next/link'
import { todos } from './data.js'

// app/todos/page.js 對應網址 /todos
export default function TodosPage() {
  return (
    <>
      <h1>待辦清單</h1>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {/* <Link> 換頁時不會重新載入整個網頁 */}
            <Link href={`/todos/${todo.id}`}>{todo.title}</Link>
          </li>
        ))}
      </ul>
    </>
  )
}
