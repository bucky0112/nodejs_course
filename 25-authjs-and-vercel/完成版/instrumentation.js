// Next.js 啟動伺服器時會先執行這裡的 register()。
// 和第一天的 src/config/env.js 一樣：必要的環境變數少了就報錯，訊息裡寫出缺哪個。
const REQUIRED_ENV = ['DATABASE_URL', 'AUTH_SECRET', 'AUTH_GOOGLE_ID', 'AUTH_GOOGLE_SECRET']

export function register() {
  const missing = REQUIRED_ENV.filter((name) => !process.env[name])
  if (missing.length > 0) {
    throw new Error(`缺少環境變數：${missing.join('、')}。請照 .env.example 建立 .env`)
  }
}
