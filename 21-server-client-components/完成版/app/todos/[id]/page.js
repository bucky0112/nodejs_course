import { notFound } from 'next/navigation'
import { getTodo } from '@/lib/todos'

// app/todos/[id]/page.js 對應 /todos/1、/todos/2……
export default async function TodoPage({ params }) {
  const { id } = await params // Next.js 16 的 params 是 Promise，要先 await
  const todo = await getTodo(Number(id))

  // 找不到就交給 app/not-found.js，狀態碼是 404
  if (!todo) notFound()

  return (
    <>
      <h1>{todo.title}</h1>
      <p>編號：{todo.id}</p>
      <p>狀態：{todo.completed ? '已完成' : '未完成'}</p>
    </>
  )
}
