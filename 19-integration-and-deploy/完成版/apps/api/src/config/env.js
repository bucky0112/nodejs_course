// 啟動時就檢查必要的環境變數。
// 少了任何一個，馬上結束並說清楚少哪個，不要等到真的用到才出錯。
import 'dotenv/config'

function requireEnv(name) {
  const value = process.env[name]
  if (!value) {
    console.error(`缺少環境變數 ${name}，請檢查 .env 或部署平台的環境變數設定（可參考 .env.example）`)
    process.exit(1)
  }
  return value
}

export const env = {
  databaseUrl: requireEnv('DATABASE_URL'),
  jwtSecret: requireEnv('JWT_SECRET'),
  // 有預設值的設定不用 requireEnv
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '1h',
  // 前端的網址：只有這個來源的網頁可以呼叫 API
  clientUrl: requireEnv('CLIENT_URL'),
}
