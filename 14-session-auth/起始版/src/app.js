// app.js 負責「組裝」：建立 app、掛 middleware 與路由，但不呼叫 listen。
import express from 'express'
import morgan from 'morgan'
import { routes } from './routes/index.js'
import { notFound, errorHandler } from './middleware/errorHandler.js'

export const app = express()

app.use(express.json())
app.use(morgan('dev'))

app.use(routes)

app.use(notFound)
app.use(errorHandler) // 一定放最後
