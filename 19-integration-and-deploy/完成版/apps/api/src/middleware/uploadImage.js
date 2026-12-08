// 接收上傳的圖片。multer 負責解析 multipart/form-data，解析完檔案會在 req.file。
import multer from 'multer'
import { HttpError } from '../lib/httpError.js'
import { IMAGE_TYPES } from '../storage/fileName.js'

const MAX_SIZE = 2 * 1024 * 1024 // 2 MB

const upload = multer({
  // 先把檔案放在記憶體（req.file.buffer），存到哪裡交給 storage 決定
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_SIZE, files: 1 },
  fileFilter(req, file, cb) {
    if (!IMAGE_TYPES[file.mimetype]) {
      return cb(new HttpError(400, '只接受 JPEG、PNG、WebP 圖片'))
    }
    cb(null, true)
  },
})

// 表單欄位名稱要叫 image
export const uploadImage = upload.single('image')
