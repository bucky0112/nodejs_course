// app.js 負責「組裝」：建立 app、掛 middleware 與路由，但不呼叫 listen。
import path from 'node:path'
import express from 'express'
import morgan from 'morgan'
import session from 'express-session'
import { env } from './config/env.js'
import { routes } from './routes/index.js'
import { notFound, errorHandler } from './middleware/errorHandler.js'

export const app = express()

app.use(express.json())
app.use(morgan('dev'))

// session：第 14 單元教過。登入後把 userId 存在這裡；Google 登入的 state 也暫存在這裡
app.use(
  session({
    secret: env.sessionSecret,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      // 從 Google 導回來是「點連結」等級的跳轉，lax 才會帶上這張 cookie；strict 會讓 state 比對失敗
      sameSite: 'lax',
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

// 測試頁：public/ 裡的檔案直接當靜態檔提供，開 http://localhost:3000/ 就看得到
app.use(express.static(path.join(import.meta.dirname, '../public')))

app.use(routes)

app.use(notFound)
app.use(errorHandler) // 一定放最後
