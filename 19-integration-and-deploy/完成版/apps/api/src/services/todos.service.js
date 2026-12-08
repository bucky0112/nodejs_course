// service：業務邏輯 + 驗證 + 資料存取。不認識 req / res，只吃參數、回資料，出錯就拋 HttpError。
// 每個函式的第一個參數都是 userId：只能看到、改到自己的 todo。
import { prisma } from '../db/prisma.js'
import { HttpError } from '../lib/httpError.js'
import { saveImage } from '../storage/index.js'

async function findOrThrow(userId, id) {
  // /todos/abc 轉成數字是 NaN，不是合法 id，直接當作找不到
  if (!Number.isInteger(id)) throw new HttpError(404, '找不到這筆 todo')
  // 條件同時比對 id 和 userId：別人的 todo 查不到，一樣回 404，不透露「這筆存在但不是你的」
  const todo = await prisma.todo.findFirst({ where: { id, userId } })
  if (!todo) throw new HttpError(404, '找不到這筆 todo')
  return todo
}

function assertTitle(title) {
  if (typeof title !== 'string' || title.trim() === '') {
    throw new HttpError(400, 'title 必填，且必須是非空字串')
  }
}

export async function listTodos(userId, { completed } = {}) {
  const where = completed === undefined ? { userId } : { userId, completed: completed === 'true' }
  return prisma.todo.findMany({ where, orderBy: { id: 'asc' } })
}

export async function getTodo(userId, id) {
  return findOrThrow(userId, id)
}

export async function createTodo(userId, { title } = {}) {
  assertTitle(title)
  return prisma.todo.create({ data: { title: title.trim(), userId } })
}

export async function updateTodo(userId, id, { title, completed } = {}) {
  await findOrThrow(userId, id) // 先確認存在（404），再檢查欄位（400）
  if (title !== undefined) assertTitle(title)
  if (completed !== undefined && typeof completed !== 'boolean') {
    throw new HttpError(400, 'completed 必須是布林值')
  }
  if (title === undefined && completed === undefined) {
    throw new HttpError(400, '沒有提供要更新的欄位')
  }
  return prisma.todo.update({
    where: { id },
    data: { title: title?.trim(), completed }, // 值是 undefined 的欄位，Prisma 會略過不更新
  })
}

export async function deleteTodo(userId, id) {
  await findOrThrow(userId, id)
  await prisma.todo.delete({ where: { id } })
}

export async function setTodoImage(userId, id, file) {
  await findOrThrow(userId, id) // 先確認這筆 todo 是自己的，再存檔案
  if (!file) throw new HttpError(400, '請附上圖片，欄位名稱是 image')

  // 檔案存到儲存空間，資料庫只記網址
  const imageUrl = await saveImage(file)
  return prisma.todo.update({ where: { id }, data: { imageUrl } })
}
