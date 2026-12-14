'use server'
// 第一行的 'use server' 讓這個檔案匯出的函式都變成 Server Action：
// 只在伺服器執行，表單可以直接把它當成 action，不用自己寫 API 和 fetch

import { revalidatePath } from 'next/cache'
import { prisma } from '@/lib/prisma'

// 新增：給 useActionState 用，第一個參數是上一次回傳的 state，第二個是表單資料
export async function createTodo(prevState, formData) {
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

  await prisma.todo.create({ data: { title } })
  revalidatePath('/todos') // 告訴 Next.js：/todos 的資料變了，要重新渲染
  return { error: null, title: '' }
}

// 切換完成狀態：表單用 hidden input 帶 id 過來
export async function toggleTodo(formData) {
  const id = Number(formData.get('id'))
  const todo = await prisma.todo.findUnique({ where: { id } })
  if (!todo) return

  await prisma.todo.update({ where: { id }, data: { completed: !todo.completed } })
  revalidatePath('/todos')
}

export async function deleteTodo(formData) {
  const id = Number(formData.get('id'))
  // deleteMany 找不到資料時不會丟錯，已經被刪掉的 todo 再按一次刪除也沒關係
  await prisma.todo.deleteMany({ where: { id } })
  revalidatePath('/todos')
}
