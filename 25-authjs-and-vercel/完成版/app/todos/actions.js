'use server'
// 第一行的 'use server' 讓這個檔案匯出的函式都變成 Server Action：
// 只在伺服器執行，表單可以直接把它當成 action，不用自己寫 API 和 fetch

import { revalidatePath } from 'next/cache'
import { auth } from '@/auth'
import { prisma } from '@/lib/prisma'

// Server Action 也是一個可以直接 POST 的網址，proxy.js 不一定擋得到，
// 所以每個 action 開頭都自己檢查一次登入
async function requireUserId() {
  const session = await auth()
  if (!session?.user?.id) {
    throw new Error('請先登入')
  }
  return session.user.id
}

// 新增：給 useActionState 用，第一個參數是上一次回傳的 state，第二個是表單資料
export async function createTodo(prevState, formData) {
  const userId = await requireUserId()
  const input = String(formData.get('title') ?? '')
  const title = input.trim()

  // 驗證一定要在伺服器做：瀏覽器端的檢查可以被關掉或繞過
  // 驗證失敗時把原本輸入的字（input）傳回去，表單才能放回輸入框
  if (title.length === 0) {
    return { error: '請輸入待辦事項', title: input }
  }
  if (title.length > 200) {
    return { error: '待辦事項最多 200 個字', title: input }
  }

  await prisma.todo.create({ data: { title, userId } })
  revalidatePath('/todos') // 告訴 Next.js：/todos 的資料變了，要重新渲染
  return { error: null, title: '' }
}

// 切換完成狀態：條件同時比對 id 和 userId，別人的 todo 查不到，也就改不到
export async function toggleTodo(formData) {
  const userId = await requireUserId()
  const id = Number(formData.get('id'))
  const todo = await prisma.todo.findFirst({ where: { id, userId } })
  if (!todo) return

  await prisma.todo.update({ where: { id }, data: { completed: !todo.completed } })
  revalidatePath('/todos')
}

export async function deleteTodo(formData) {
  const userId = await requireUserId()
  const id = Number(formData.get('id'))
  // 加上 userId：就算有人改了表單裡的 id，也刪不到別人的 todo
  await prisma.todo.deleteMany({ where: { id, userId } })
  revalidatePath('/todos')
}
