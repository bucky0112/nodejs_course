// app.js 負責「組裝」：建立 app、掛 middleware 與路由，但不呼叫 listen。
// 這樣測試（第 8 堂）可以直接 import app，不用真的開 port。
import path from 'node:path'
import express from 'express'
import morgan from 'morgan'
import cookieParser from 'cookie-parser'
import { env } from './config/env.js' // 最先載入：環境變數沒設好就不要啟動
import { UPLOADS_DIR } from './storage/local.js'
import { routes } from './routes/index.js'
import { notFound, errorHandler } from './middleware/errorHandler.js'

export const app = express()

app.use(express.json())
// 跑測試時（vitest 會把 NODE_ENV 設成 'test'）不印請求記錄，輸出比較乾淨
if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'))
}

app.use(cookieParser()) // 讀得到 req.cookies，Google 登入要用它比對 state

// 測試頁：public/ 裡的檔案直接當靜態檔提供，開 http://localhost:3000/ 就看得到
app.use(express.static(path.join(import.meta.dirname, '../public')))

// 本機儲存時，讓瀏覽器讀得到 uploads/ 裡的圖片
if (env.storageDriver === 'local') {
  app.use('/uploads', express.static(UPLOADS_DIR))
}

app.use(routes)

app.use(notFound)
app.use(errorHandler) // 一定放最後
