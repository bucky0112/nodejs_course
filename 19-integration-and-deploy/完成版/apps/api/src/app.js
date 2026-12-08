// app.js 負責「組裝」：建立 app、掛 middleware 與路由，但不呼叫 listen。
import express from 'express'
import morgan from 'morgan'
import cors from 'cors'
import { env } from './config/env.js'
import { routes } from './routes/index.js'
import { notFound, errorHandler } from './middleware/errorHandler.js'

export const app = express()

// CORS：瀏覽器預設不讓網頁呼叫「別的來源」的 API。
// 這裡明確列出允許的前端網址；不在名單上的來源，回應不會帶 Access-Control-Allow-Origin，瀏覽器就會擋下。
// 要放在所有路由之前，預檢請求（OPTIONS）才會被它處理。
app.use(cors({ origin: [env.clientUrl] }))

app.use(express.json())
app.use(morgan('dev'))

app.use(routes)

app.use(notFound)
app.use(errorHandler) // 一定放最後
