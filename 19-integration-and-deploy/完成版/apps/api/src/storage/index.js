// 依 STORAGE_DRIVER 決定圖片存哪裡。
// 兩種儲存方式都提供同一個函式 saveImage(file)，回傳圖片網址；呼叫的人不用知道存去哪。
import { env } from '../config/env.js'
import * as local from './local.js'
import * as s3 from './s3.js'

const drivers = { local, s3 }

export const saveImage = drivers[env.storageDriver].saveImage
