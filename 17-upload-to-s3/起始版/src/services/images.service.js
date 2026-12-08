// service：業務邏輯 + 資料存取。不認識 req / res。
import { prisma } from '../db/prisma.js'

// 新上傳的排前面
export async function listImages() {
  return prisma.image.findMany({ orderBy: { id: 'desc' } })
}

// 這個單元會在這裡加上 createImage
