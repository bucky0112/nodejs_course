// 前端呼叫 API 都經過這個檔案。API 在哪裡、怎麼帶 token，只寫在這裡一次。

// API 的網址來自環境變數（apps/web/.env），本機和線上各設各的，程式碼不用改
const API_URL = import.meta.env.VITE_API_URL

// token 只放在記憶體變數裡：重新整理頁面就要重新登入，但不會留在瀏覽器的儲存空間
let token = null

export function setToken(value) {
  token = value
}

// Google 登入的起點在 API 那一邊；這是一個普通的連結，整個分頁會被帶去 Google，不是用 fetch
export const googleLoginUrl = `${API_URL}/auth/google`

// 所有 API 請求都走這裡：有 token 就帶上 Authorization 標頭
export async function api(path, options = {}) {
  const headers = { ...options.headers }
  if (token) headers.Authorization = `Bearer ${token}`
  // 傳 JSON 才設 Content-Type；傳檔案（FormData）時讓瀏覽器自己設，它會加上分隔用的 boundary
  if (typeof options.body === 'string') headers['Content-Type'] = 'application/json'

  const res = await fetch(`${API_URL}${path}`, { ...options, headers })
  const data = res.status === 204 ? null : await res.json()
  if (!res.ok) throw new Error(data.error)
  return data
}
