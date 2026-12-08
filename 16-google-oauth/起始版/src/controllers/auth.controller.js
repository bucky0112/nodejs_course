// controller：只碰 HTTP。session 的讀寫寫在這裡。
import * as authService from '../services/auth.service.js'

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

// 這個單元會在這裡加上 googleStart 與 googleCallback
