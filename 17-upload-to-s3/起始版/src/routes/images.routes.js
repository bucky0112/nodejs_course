// route：只宣告「哪個方法 + 路徑」對到哪個 controller，不寫任何邏輯。
import { Router } from 'express'
import * as imagesController from '../controllers/images.controller.js'

export const imagesRouter = Router()

imagesRouter.get('/', imagesController.list)

// 這個單元會在這裡加上 POST /（上傳圖片）
