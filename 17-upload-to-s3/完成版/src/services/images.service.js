// service：業務邏輯 + 資料存取。不認識 req / res。
import { prisma } from '../db/prisma.js'
import { HttpError } from '../lib/httpError.js'
import { saveImage } from '../storage/index.js'

// 新上傳的排前面
export async function listImages() {
  return prisma.image.findMany({ orderBy: { id: 'desc' } })
}

export async function createImage(file) {
  if (!file) throw new HttpError(400, '請附上圖片，欄位名稱是 image')

  // 檔案存到儲存空間，資料庫只記網址
  const url = await saveImage(file)
  return prisma.image.create({ data: { url } })
}
