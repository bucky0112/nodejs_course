// 替上傳的檔案取一個新檔名。
// 不用使用者原本的檔名：可能重複、可能有奇怪的字元，甚至可能是 ../../ 這種想跳出資料夾的路徑。
import crypto from 'node:crypto'

// 允許的圖片格式，以及各自的副檔名
export const IMAGE_TYPES = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
}

export function randomFileName(mimetype) {
  return `${crypto.randomUUID()}.${IMAGE_TYPES[mimetype]}`
}
