// service：業務邏輯 + 驗證 + 資料存取。不認識 req / res。
// 每個函式的第一個參數都是 userId：只看得到、只新增到自己的 todo。
import { prisma } from '../db/prisma.js'
import { HttpError } from '../lib/httpError.js'

export async function listTodos(userId) {
  return prisma.todo.findMany({ where: { userId }, orderBy: { id: 'asc' } })
}

export async function createTodo(userId, { title } = {}) {
  if (typeof title !== 'string' || title.trim() === '') {
    throw new HttpError(400, 'title 必填，且必須是非空字串')
  }
  return prisma.todo.create({ data: { title: title.trim(), userId } })
}
