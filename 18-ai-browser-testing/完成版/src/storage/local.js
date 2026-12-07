// 本機儲存：把檔案寫進專案的 uploads/ 資料夾，由 Express 當靜態檔提供。
// 開發時很方便；但雲端平台重新部署時會清空磁碟，正式環境不能用這個。
import fs from 'node:fs/promises'
import path from 'node:path'
import { env } from '../config/env.js'
import { randomFileName } from './fileName.js'

export const UPLOADS_DIR = path.join(import.meta.dirname, '../../uploads')

// 存好之後回傳圖片的網址
export async function saveImage(file) {
  const fileName = randomFileName(file.mimetype)
  await fs.mkdir(UPLOADS_DIR, { recursive: true }) // 資料夾不存在就建立
  await fs.writeFile(path.join(UPLOADS_DIR, fileName), file.buffer)
  return `${env.appUrl}/uploads/${fileName}`
}
