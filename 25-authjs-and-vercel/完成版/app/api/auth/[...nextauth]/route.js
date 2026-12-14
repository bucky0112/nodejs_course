// Auth.js 需要的網址都在 /api/auth/ 底下：登入頁、Google 導回來的 callback、登出……
// [...nextauth] 會接住 /api/auth/ 後面的任何路徑，交給 Auth.js 處理
import { handlers } from '@/auth'

export const { GET, POST } = handlers
