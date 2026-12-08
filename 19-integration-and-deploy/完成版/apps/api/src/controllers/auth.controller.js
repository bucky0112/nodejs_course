// controller：只碰 HTTP。
import crypto from 'node:crypto'
import * as authService from '../services/auth.service.js'
import * as googleService from '../services/google.service.js'
import { signToken } from '../lib/token.js'
import { HttpError } from '../lib/httpError.js'
import { env } from '../config/env.js'

const STATE_COOKIE = 'oauth_state'

export async function register(req, res) {
  res.status(201).json(await authService.register(req.body))
}

export async function login(req, res) {
  const user = await authService.verifyLogin(req.body)
  // 伺服器不用記住任何東西：把 token 交給前端，之後每個請求由前端自己帶回來
  res.json({ token: signToken(user) })
}

export async function me(req, res) {
  res.json(await authService.getUser(req.userId))
}

// GET /auth/google：把使用者帶去 Google 登入
export function googleStart(req, res) {
  // state 是防偽造用的隨機字串：存一份在 cookie，另一份交給 Google 帶回來，回來時比對
  const state = crypto.randomBytes(16).toString('hex')
  res.cookie(STATE_COOKIE, state, {
    httpOnly: true,
    sameSite: 'lax', // 從 Google 導回來是「點連結」等級的跳轉，lax 才會帶上
    maxAge: 1000 * 60 * 10, // 10 分鐘內要完成登入
  })
  res.redirect(googleService.buildAuthUrl(state))
}

// GET /auth/google/callback：Google 把使用者帶回來，網址上有 code 和 state
export async function googleCallback(req, res) {
  const { code, state } = req.query
  const expected = req.cookies[STATE_COOKIE]
  res.clearCookie(STATE_COOKIE) // state 只能用一次

  // state 對不上：這次回來不是我們自己發起的登入，直接拒絕，不去問 Google
  if (!state || !expected || state !== expected) {
    throw new HttpError(400, '登入請求無效，請重新登入')
  }
  if (!code) {
    throw new HttpError(400, '沒有收到授權碼，可能是在 Google 的畫面取消了')
  }

  const profile = await googleService.getProfileFromCode(code)
  const user = await authService.findOrCreateGoogleUser(profile)

  // 之後就和帳密登入一樣：發一張我們自己的 JWT。
  // 放在網址的 # 後面交給前端：# 之後的內容不會被送到伺服器，也不會進伺服器的 log
  // 前端和 API 不在同一個網址了，所以要導回前端的網址
  res.redirect(`${env.clientUrl}/#token=${signToken(user)}`)
}
