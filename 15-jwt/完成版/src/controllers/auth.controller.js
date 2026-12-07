// controller：只碰 HTTP。
import * as authService from '../services/auth.service.js'
import { signToken } from '../lib/token.js'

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
