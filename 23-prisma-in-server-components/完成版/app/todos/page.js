import Link from 'next/link'
import { prisma } from '@/lib/prisma'

// 每次請求都重新查資料庫。
// 沒有這行，next build 會在建置時查一次、把結果存成靜態頁面，部署後資料就不會變
export const dynamic = 'force-dynamic'

// Server Component 直接查資料庫：不用另外寫 API，也不用 fetch
export default async function TodosPage() {
  const todos = await prisma.todo.findMany({ orderBy: { id: 'asc' } })

  return (
    <>
      <h1>待辦清單</h1>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <Link href={`/todos/${todo.id}`} className={todo.completed ? 'done' : undefined}>
              {todo.title}
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
