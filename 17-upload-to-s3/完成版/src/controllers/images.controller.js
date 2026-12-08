// controller：只碰 HTTP。從 req 拿參數、呼叫 service、決定狀態碼、回 res。
import * as imagesService from '../services/images.service.js'

export async function list(req, res) {
  res.json(await imagesService.listImages())
}

export async function upload(req, res) {
  // req.file 是 multer 放進來的；沒附檔案時是 undefined，交給 service 判斷
  res.status(201).json(await imagesService.createImage(req.file))
}
