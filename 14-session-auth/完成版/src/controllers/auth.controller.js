// controller：只碰 HTTP。session 是 HTTP 層的東西，所以讀寫 req.session 寫在這裡。
import * as authService from '../services/auth.service.js'

export async function register(req, res) {
  res.status(201).json(await authService.register(req.body))
}

export async function login(req, res, next) {
  const user = await authService.verifyLogin(req.body)
  // 登入成功先換一個新的 session id，避免沿用登入前就被別人知道的 id
  req.session.regenerate((err) => {
    if (err) return next(err)
    req.session.userId = user.id // 只存 id，其他資料需要時再查
    res.json(user)
  })
}

export function logout(req, res, next) {
  // 把伺服器上的 session 刪掉，再請瀏覽器把 cookie 清掉
  req.session.destroy((err) => {
    if (err) return next(err)
    res.clearCookie('connect.sid')
    res.status(204).send()
  })
}

export async function me(req, res) {
  res.json(await authService.getUser(req.userId))
}
