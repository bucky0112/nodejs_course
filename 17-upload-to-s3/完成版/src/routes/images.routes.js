// route：只宣告「哪個方法 + 路徑」對到哪個 controller，不寫任何邏輯。
import { Router } from 'express'
import * as imagesController from '../controllers/images.controller.js'
import { uploadImage } from '../middleware/uploadImage.js'

export const imagesRouter = Router()

imagesRouter.get('/', imagesController.list)
// 上傳圖片：先讓 multer 把檔案解析出來，再交給 controller
imagesRouter.post('/', uploadImage, imagesController.upload)
