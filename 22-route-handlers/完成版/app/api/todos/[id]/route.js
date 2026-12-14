import { getTodo, updateTodo, deleteTodo } from '@/lib/todos'

// app/api/todos/[id]/route.js 對應 /api/todos/1、/api/todos/2……
// 第二個參數的 params 和頁面一樣是 Promise

// GET /api/todos/:id：單筆，200 / 404
export async function GET(request, { params }) {
  const { id } = await params
  const todo = await getTodo(Number(id))
  if (!todo) {
    return Response.json({ error: '找不到這筆 todo' }, { status: 404 })
  }
  return Response.json(todo)
}

// PATCH /api/todos/:id：部分更新，200 / 400 / 404
export async function PATCH(request, { params }) {
  const { id } = await params
  // 先確認這筆存在（404），再檢查 body（400），和第 5 堂的順序一樣
  const todo = await getTodo(Number(id))
  if (!todo) {
    return Response.json({ error: '找不到這筆 todo' }, { status: 404 })
  }

  const body = await request.json().catch(() => ({}))
  const { title, completed } = body ?? {}
  const changes = {}

  if (title !== undefined) {
    if (typeof title !== 'string' || title.trim() === '') {
      return Response.json({ error: 'title 必須是非空字串' }, { status: 400 })
    }
    changes.title = title.trim()
  }

  if (completed !== undefined) {
    if (typeof completed !== 'boolean') {
      return Response.json({ error: 'completed 必須是布林值' }, { status: 400 })
    }
    changes.completed = completed
  }

  const updated = await updateTodo(todo.id, changes)
  return Response.json(updated)
}

// DELETE /api/todos/:id：刪除，204 / 404
export async function DELETE(request, { params }) {
  const { id } = await params
  const deleted = await deleteTodo(Number(id))
  if (!deleted) {
    return Response.json({ error: '找不到這筆 todo' }, { status: 404 })
  }
  // 204 不能有 body
  return new Response(null, { status: 204 })
}
