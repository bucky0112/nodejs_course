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
  // 沒有 passwordHash 代表這個帳號是用 Google 註冊的，不能用密碼登入
  if (!user || !user.passwordHash) throw failed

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

// Google 登入成功後，找出（或建立）對應的使用者。profile 是 Google 回傳的使用者資料。
export async function findOrCreateGoogleUser(profile) {
  // 只接受 Google 已驗證過的 email，否則有人可以用別人的 email 冒名綁定帳號
  if (!profile.email || !profile.email_verified) {
    throw new HttpError(400, '這個 Google 帳號的 email 尚未驗證')
  }

  // 1. 以前用 Google 登入過：用 Google 的編號（sub）找
  const byGoogleId = await prisma.user.findUnique({
    where: { googleId: profile.sub },
    select: publicFields,
  })
  if (byGoogleId) return byGoogleId

  // 2. 同一個 email 已經用密碼註冊過：把 Google 編號補上去，並把原本的密碼作廢。
  // 我們註冊時沒有寄信驗證 email，所以沒辦法確定當初設密碼的人就是信箱的主人：
  // 有人可以搶先用你的 email 註冊，等你用 Google 登入後，再用他設的密碼進你的帳號。
  // Google 已經證明「現在這個人」擁有這個信箱，所以以 Google 為準，舊密碼不再能用。
  const byEmail = await prisma.user.findUnique({ where: { email: profile.email } })
  if (byEmail) {
    return prisma.user.update({
      where: { id: byEmail.id },
      data: { googleId: profile.sub, passwordHash: null },
      select: publicFields,
    })
  }

  // 3. 第一次來：建立新使用者，沒有密碼
  return prisma.user.create({
    data: { email: profile.email, googleId: profile.sub },
    select: publicFields,
  })
}
