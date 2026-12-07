// app.js 負責「組裝」：建立 app、掛 middleware 與路由，但不呼叫 listen。
// 這樣測試（第 8 堂）可以直接 import app，不用真的開 port。
import express from 'express'
import morgan from 'morgan'
import cookieParser from 'cookie-parser'
import cors from 'cors'
import { env } from './config/env.js' // 最先載入：環境變數沒設好就不要啟動
import { UPLOADS_DIR } from './storage/local.js'
import { routes } from './routes/index.js'
import { notFound, errorHandler } from './middleware/errorHandler.js'

export const app = express()

// CORS：瀏覽器預設不讓網頁呼叫「別的來源」的 API。
// 這裡明確列出允許的前端網址；不在名單上的來源，回應不會帶 Access-Control-Allow-Origin，瀏覽器就會擋下。
// 要放在所有路由之前，預檢請求（OPTIONS）才會被它處理。
app.use(cors({ origin: [env.clientUrl] }))

app.use(express.json())
// 跑測試時（vitest 會把 NODE_ENV 設成 'test'）不印請求記錄，輸出比較乾淨
if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'))
}

app.use(cookieParser()) // 讀得到 req.cookies，Google 登入要用它比對 state

// 本機儲存時，讓瀏覽器讀得到 uploads/ 裡的圖片
if (env.storageDriver === 'local') {
  app.use('/uploads', express.static(UPLOADS_DIR))
}

app.use(routes)

app.use(notFound)
app.use(errorHandler) // 一定放最後
