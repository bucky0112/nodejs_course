// app.js 負責「組裝」：建立 app、掛 middleware 與路由，但不呼叫 listen。
import path from 'node:path'
import express from 'express'
import morgan from 'morgan'
import { env } from './config/env.js'
import { UPLOADS_DIR } from './storage/local.js'
import { routes } from './routes/index.js'
import { notFound, errorHandler } from './middleware/errorHandler.js'

export const app = express()

app.use(express.json())
app.use(morgan('dev'))

// 測試頁：public/ 裡的檔案直接當靜態檔提供，開 http://localhost:3000/ 就看得到
app.use(express.static(path.join(import.meta.dirname, '../public')))

// 本機儲存時，讓瀏覽器讀得到 uploads/ 裡的圖片
if (env.storageDriver === 'local') {
  app.use('/uploads', express.static(UPLOADS_DIR))
}

app.use(routes)

app.use(notFound)
app.use(errorHandler) // 一定放最後
