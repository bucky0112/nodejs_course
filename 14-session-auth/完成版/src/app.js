// app.js 負責「組裝」：建立 app、掛 middleware 與路由，但不呼叫 listen。
import express from 'express'
import morgan from 'morgan'
import session from 'express-session'
import { env } from './config/env.js'
import { routes } from './routes/index.js'
import { notFound, errorHandler } from './middleware/errorHandler.js'

export const app = express()

app.use(express.json())
app.use(morgan('dev'))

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
      // 登入狀態維持多久，單位是毫秒。
      // 測試過期時先改短，確認會被登出後再改回來：
      //   10 秒：1000 * 10
      //   30 分鐘：1000 * 60 * 30
      //   1 天：1000 * 60 * 60 * 24
      //   7 天：1000 * 60 * 60 * 24 * 7
      maxAge: 1000 * 60 * 60 * 24 * 7,
    },
  }),
)

app.use(routes)

app.use(notFound)
app.use(errorHandler) // 一定放最後
