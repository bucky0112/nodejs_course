// app.js 負責「組裝」：建立 app、掛 middleware 與路由，但不呼叫 listen。
// 這樣測試（第 8 堂）可以直接 import app，不用真的開 port。
import express from 'express'
import morgan from 'morgan'
import session from 'express-session'
import { env } from './config/env.js'
import { routes } from './routes/index.js'
import { notFound, errorHandler } from './middleware/errorHandler.js'

export const app = express()

app.use(express.json())
// 跑測試時（vitest 會把 NODE_ENV 設成 'test'）不印請求記錄，輸出比較乾淨
if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'))
}

// session：伺服器記住「這個瀏覽器是誰」，瀏覽器只拿到一張寫著 session id 的 cookie。
// 預設把 session 存在伺服器的記憶體，重啟就全部登出；正式環境要換成資料庫或 Redis。
app.use(
  session({
    secret: env.sessionSecret, // 用來簽 cookie，防止別人竄改 session id
    resave: false, // session 沒變就不重存
    saveUninitialized: false, // 沒登入的訪客不建立 session、不發 cookie
    cookie: {
      httpOnly: true, // 前端的 JavaScript 讀不到這張 cookie
      sameSite: 'lax', // 別的網站發起的 POST 不會帶上這張 cookie
      maxAge: 1000 * 60 * 60 * 24 * 7, // 7 天
    },
  }),
)

app.use(routes)

app.use(notFound)
app.use(errorHandler) // 一定放最後
