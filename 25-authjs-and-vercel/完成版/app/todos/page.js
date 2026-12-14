import Link from 'next/link'
import { auth } from '@/auth'
import { prisma } from '@/lib/prisma'
import AddTodoForm from '@/components/AddTodoForm'
import { toggleTodo, deleteTodo } from './actions'

// 每次請求都重新查資料庫。
// 沒有這行，next build 會在建置時查一次、把結果存成靜態頁面，部署後資料就不會變
export const dynamic = 'force-dynamic'

export default async function TodosPage() {
  // proxy.js 已經擋掉沒登入的請求，這裡一定有 session
  const session = await auth()
  // 只查自己的 todo
  const todos = await prisma.todo.findMany({
    where: { userId: session.user.id },
    orderBy: { id: 'asc' },
  })

  return (
    <>
      <h1>待辦清單</h1>
      <AddTodoForm />
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <Link href={`/todos/${todo.id}`} className={todo.completed ? 'done' : undefined}>
              {todo.title}
            </Link>{' '}
            {/* 每個按鈕是一個小表單：action 直接給 Server Action，id 放在 hidden input */}
            <form action={toggleTodo} className="inline">
              <input type="hidden" name="id" value={todo.id} />
              <button type="submit">{todo.completed ? '改回未完成' : '完成'}</button>
            </form>{' '}
            <form action={deleteTodo} className="inline">
              <input type="hidden" name="id" value={todo.id} />
              <button type="submit">刪除</button>
            </form>
          </li>
        ))}
      </ul>
    </>
  )
}
