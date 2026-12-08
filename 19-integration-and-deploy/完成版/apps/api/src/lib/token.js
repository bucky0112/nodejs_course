// JWT 的簽發與驗證集中在這裡，其他檔案不直接碰 jsonwebtoken。
import jwt from 'jsonwebtoken'
import { env } from '../config/env.js'

// 簽發：把「這個人是誰」寫進 token，並用密鑰簽名
export function signToken(user) {
  // sub（subject）是 JWT 標準裡放「這個 token 代表誰」的欄位
  // payload 任何人都能解開來看，所以只放 id，不放密碼或其他敏感資料
  return jwt.sign({ sub: String(user.id) }, env.jwtSecret, { expiresIn: env.jwtExpiresIn })
}

// 驗證：簽章不對、過期、格式壞掉都會拋錯；通過才回傳使用者 id
export function verifyToken(token) {
  // 指定只接受 HS256：不讓 token 自己決定要用哪種演算法驗證
  const payload = jwt.verify(token, env.jwtSecret, { algorithms: ['HS256'] })
  return Number(payload.sub)
}
