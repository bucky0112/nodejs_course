import { getTodos, createTodo } from '@/lib/todos'

// app/api/todos/route.js 對應 /api/todos
// 匯出的函式名稱就是 HTTP 方法：GET、POST、PATCH、DELETE……

// GET /api/todos：列表，200
export async function GET() {
  const todos = await getTodos()
  return Response.json(todos)
}

// POST /api/todos：新增，201 / 400
export async function POST(request) {
  // 不是 JSON 的 body 會讓 request.json() 丟錯，當成空物件處理，交給下面的檢查回 400
  const body = await request.json().catch(() => ({}))
  const { title } = body ?? {}

  if (typeof title !== 'string' || title.trim() === '') {
    return Response.json({ error: 'title 必填，且必須是非空字串' }, { status: 400 })
  }

  const todo = await createTodo(title.trim())
  return Response.json(todo, { status: 201 })
}
