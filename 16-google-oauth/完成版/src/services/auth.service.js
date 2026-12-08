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

// Google 登入成功後，找出（或建立）對應的使用者。profile 是 Google 回傳的使用者資料。
export async function findOrCreateGoogleUser(profile) {
  // 只接受 Google 已驗證過的 email
  if (!profile.email || !profile.email_verified) {
    throw new HttpError(400, '這個 Google 帳號的 email 尚未驗證')
  }

  // 用 Google 的編號（sub）找：找到就更新 email（使用者可能在 Google 改過），找不到就新建
  try {
    return await prisma.user.upsert({
      where: { googleId: profile.sub },
      update: { email: profile.email },
      create: { email: profile.email, googleId: profile.sub },
      select: publicFields,
    })
  } catch (err) {
    // P2002：違反 unique。email 已經屬於另一個 Google 帳號，不自動合併，明確拒絕
    if (err.code === 'P2002') {
      throw new HttpError(409, '這個 email 已經被另一個 Google 帳號使用')
    }
    throw err
  }
}
