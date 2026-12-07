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

export const env = {
  databaseUrl: requireEnv('DATABASE_URL'),
  jwtSecret: requireEnv('JWT_SECRET'),
  // 有預設值的設定不用 requireEnv
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '1h',
  googleClientId: requireEnv('GOOGLE_CLIENT_ID'),
  googleClientSecret: requireEnv('GOOGLE_CLIENT_SECRET'),
  googleRedirectUri: requireEnv('GOOGLE_REDIRECT_URI'),
}
