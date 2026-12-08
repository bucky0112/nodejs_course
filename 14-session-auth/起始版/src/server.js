// server.js 負責「啟動」：把組好的 app 跑起來。
import { app } from './app.js'

const PORT = process.env.PORT || 3000
app.listen(PORT, (err) => {
  // Express 5：啟動失敗（例如 port 被占用）時，錯誤會傳進這個 callback，不會自己丟出來。
  // 沒檢查的話會照樣印出「伺服器啟動」，但其實沒有在聽任何請求。
  if (err) {
    console.error(
      err.code === 'EADDRINUSE'
        ? `伺服器無法啟動：port ${PORT} 已經被其他程式使用，請先關掉它（常見是另一個還在跑的 npm run dev）`
        : `伺服器無法啟動：${err.message}`,
    )
    process.exit(1)
  }
  console.log(`伺服器啟動：http://localhost:${PORT}`)
})
