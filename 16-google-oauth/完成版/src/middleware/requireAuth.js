// 保護路由：沒登入就擋下來，有登入就把使用者 id 放到 req.userId 給後面用。
import { HttpError } from '../lib/httpError.js'

export function requireAuth(req, res, next) {
  if (!req.session.userId) {
    throw new HttpError(401, '請先登入')
  }
  req.userId = req.session.userId
  next()
}
