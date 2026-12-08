// service：使用者相關的規則。不認識 req / res。
import { prisma } from '../db/prisma.js'
import { HttpError } from '../lib/httpError.js'

// 回給前端的使用者資料只有這兩欄
const publicFields = { id: true, email: true }

export async function getUser(id) {
  const user = await prisma.user.findUnique({ where: { id }, select: publicFields })
  if (!user) throw new HttpError(401, '請先登入')
  return user
}

// 這個單元會在這裡加上 findOrCreateGoogleUser
