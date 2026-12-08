// controller：只碰 HTTP。從 req 拿參數、呼叫 service、決定狀態碼、回 res。
import * as imagesService from '../services/images.service.js'

export async function list(req, res) {
  res.json(await imagesService.listImages())
}

// 這個單元會在這裡加上 upload
