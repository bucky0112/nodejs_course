// service：註冊與登入的規則。不認識 req / res。
import bcrypt from 'bcrypt'
import { prisma } from '../db/prisma.js'
import { HttpError } from '../lib/httpError.js'

// 雜湊的運算成本。數字越大越慢、越難暴力破解；10–12 是常見的設定
const SALT_ROUNDS = 10

// 回給前端的使用者資料只有這兩欄，passwordHash 絕對不外流
const publicFields = { id: true, email: true }

function assertCredentials(email, password) {
  if (typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new HttpError(400, 'email 格式不正確')
  }
  if (typeof password !== 'string' || password.length < 8) {
    throw new HttpError(400, '密碼至少要 8 個字元')
  }
}

export async function register({ email, password } = {}) {
  assertCredentials(email, password)
  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) throw new HttpError(409, '這個 email 已經註冊過了')

  // hash 會自動產生 salt，並把 salt 一起存進結果字串
  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS)
  return prisma.user.create({ data: { email, passwordHash }, select: publicFields })
}

export async function verifyLogin({ email, password } = {}) {
  // email 不存在、密碼錯誤，回一模一樣的訊息：不讓人試出哪些 email 有註冊
  const failed = new HttpError(401, 'email 或密碼錯誤')
  if (typeof email !== 'string' || typeof password !== 'string') throw failed

  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) throw failed

  // compare 會從 passwordHash 取出 salt，把輸入的密碼雜湊後比對
  const ok = await bcrypt.compare(password, user.passwordHash)
  if (!ok) throw failed

  return { id: user.id, email: user.email }
}

export async function getUser(id) {
  const user = await prisma.user.findUnique({ where: { id }, select: publicFields })
  if (!user) throw new HttpError(401, '請先登入')
  return user
}
