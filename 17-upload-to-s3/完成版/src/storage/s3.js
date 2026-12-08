// S3 儲存：把檔案上傳到 AWS S3 的 bucket，回傳公開網址。
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3'
import { env } from '../config/env.js'
import { randomFileName } from './fileName.js'

const client = new S3Client({
  region: env.awsRegion,
  credentials: {
    accessKeyId: env.awsAccessKeyId,
    secretAccessKey: env.awsSecretAccessKey,
  },
})

// 存好之後回傳圖片的網址
export async function saveImage(file) {
  // Key 是檔案在 bucket 裡的「路徑」。加上 images/ 前綴，之後別種檔案可以放別的前綴
  const key = `images/${randomFileName(file.mimetype)}`
  await client.send(
    new PutObjectCommand({
      Bucket: env.s3Bucket,
      Key: key,
      Body: file.buffer,
      ContentType: file.mimetype, // 沒設的話，瀏覽器開這個網址會變成下載檔案
    }),
  )
  return `https://${env.s3Bucket}.s3.${env.awsRegion}.amazonaws.com/${key}`
}
