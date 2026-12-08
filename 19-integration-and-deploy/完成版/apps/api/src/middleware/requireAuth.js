// 保護路由：從 Authorization 標頭取出 token 並驗證。
// 通過就把使用者 id 放到 req.userId 給後面用；其餘情況一律 401。
import { HttpError } from '../lib/httpError.js'
import { verifyToken } from '../lib/token.js'

export function requireAuth(req, res, next) {
  // 標頭長這樣：Authorization: Bearer eyJhbGciOi...
  const [scheme, token] = (req.headers.authorization || '').split(' ')
  if (scheme !== 'Bearer' || !token) {
    throw new HttpError(401, '請先登入')
  }

  try {
    req.userId = verifyToken(token)
  } catch {
    // 簽章不對、過期、格式壞掉：對外都是同一句話，不透露是哪一種
    throw new HttpError(401, '登入已失效，請重新登入')
  }
  next()
}
