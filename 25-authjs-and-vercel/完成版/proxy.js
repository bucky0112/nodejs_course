// Next.js 16 的 proxy.js（舊版叫 middleware.js）：請求進到頁面之前先經過這裡。
// 直接用 Auth.js 的 auth 當 proxy：沒登入的請求會被導向登入頁（判斷寫在 auth.js 的 authorized）
export { auth as proxy } from '@/auth'

// 只有 /todos 開頭的頁面需要登入，首頁不用
export const config = {
  matcher: ['/todos', '/todos/:path*'],
}
