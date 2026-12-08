// 啟動時就檢查必要的環境變數。
// 少了任何一個，馬上結束並說清楚少哪個，不要等到有人登入才出錯。
import 'dotenv/config'

function requireEnv(name) {
  const value = process.env[name]
  if (!value) {
    console.error(`缺少環境變數 ${name}，請檢查 .env（可參考 .env.example）`)
    process.exit(1)
  }
  return value
}

// 圖片存哪裡。只接受這兩個值，打錯字就不要啟動
const storageDriver = requireEnv('STORAGE_DRIVER')
if (!['local', 's3'].includes(storageDriver)) {
  console.error(`環境變數 STORAGE_DRIVER 只能是 local 或 s3，目前是 ${storageDriver}`)
  process.exit(1)
}

// 選了 s3 才檢查 AWS 的設定；用 local 的人不需要 AWS 帳號
const s3 =
  storageDriver === 's3'
    ? {
        awsRegion: requireEnv('AWS_REGION'),
        s3Bucket: requireEnv('S3_BUCKET'),
        awsAccessKeyId: requireEnv('AWS_ACCESS_KEY_ID'),
        awsSecretAccessKey: requireEnv('AWS_SECRET_ACCESS_KEY'),
      }
    : {}

export const env = {
  databaseUrl: requireEnv('DATABASE_URL'),
  jwtSecret: requireEnv('JWT_SECRET'),
  // 有預設值的設定不用 requireEnv
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '1h',
  googleClientId: requireEnv('GOOGLE_CLIENT_ID'),
  googleClientSecret: requireEnv('GOOGLE_CLIENT_SECRET'),
  googleRedirectUri: requireEnv('GOOGLE_REDIRECT_URI'),
  appUrl: process.env.APP_URL || 'http://localhost:3000',
  clientUrl: requireEnv('CLIENT_URL'),
  storageDriver,
  ...s3,
}
