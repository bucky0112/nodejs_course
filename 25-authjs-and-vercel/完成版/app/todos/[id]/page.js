import { notFound } from 'next/navigation'
import { auth } from '@/auth'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export default async function TodoPage({ params }) {
  const { id } = await params // Next.js 16 的 params 是 Promise，要先 await

  // 網址上的 id 不是整數（例如 /todos/abc）就直接 404，不要拿去查資料庫
  const todoId = Number(id)
  if (!Number.isInteger(todoId)) notFound()

  // 別人的 todo 也當成找不到
  const session = await auth()
  const todo = await prisma.todo.findFirst({ where: { id: todoId, userId: session.user.id } })
  if (!todo) notFound()

  return (
    <>
      <h1>{todo.title}</h1>
      <p>編號：{todo.id}</p>
      <p>狀態：{todo.completed ? '已完成' : '未完成'}</p>
      <p>建立時間：{todo.createdAt.toLocaleString('zh-TW', { timeZone: 'Asia/Taipei' })}</p>
    </>
  )
}
