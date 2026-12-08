// controller：只碰 HTTP。session 的讀寫寫在這裡。
import crypto from 'node:crypto'
import * as authService from '../services/auth.service.js'
import * as googleService from '../services/google.service.js'
import { HttpError } from '../lib/httpError.js'

// GET /auth/me：目前登入的人
export async function me(req, res) {
  res.json(await authService.getUser(req.userId))
}

// POST /auth/logout：刪掉伺服器上的 session，請瀏覽器清掉 cookie
export function logout(req, res, next) {
  req.session.destroy((err) => {
    if (err) return next(err)
    res.clearCookie('connect.sid')
    res.status(204).send()
  })
}

// GET /auth/google：把使用者帶去 Google 登入
export function googleStart(req, res) {
  // state 是防偽造用的隨機字串：一份存在 session，另一份交給 Google 帶回來，回來時比對
  const state = crypto.randomBytes(16).toString('hex')
  req.session.oauthState = state
  res.redirect(googleService.buildAuthUrl(state))
}

// GET /auth/google/callback：Google 把使用者帶回來，網址上有 code 和 state
export async function googleCallback(req, res, next) {
  const { code, state } = req.query
  const expected = req.session.oauthState
  delete req.session.oauthState // state 只能用一次

  // state 對不上：這次回來不是我們自己發起的登入，直接拒絕，不去問 Google
  if (!state || !expected || state !== expected) {
    throw new HttpError(400, '登入請求無效，請重新登入')
  }
  if (!code) {
    throw new HttpError(400, '沒有收到授權碼，可能是在 Google 的畫面取消了')
  }

  const profile = await googleService.getProfileFromCode(code)
  const user = await authService.findOrCreateGoogleUser(profile)

  // 之後就和第 14 單元的帳密登入一樣：換一個新的 session id，記住 userId
  req.session.regenerate((err) => {
    if (err) return next(err)
    req.session.userId = user.id
    res.redirect('/')
  })
}
