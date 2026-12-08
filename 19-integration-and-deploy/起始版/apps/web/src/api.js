// 前端呼叫 API 都經過這個檔案。API 在哪裡、怎麼帶 token，只寫在這裡一次。

// API 的網址來自環境變數（apps/web/.env），本機和線上各設各的，程式碼不用改
const API_URL = import.meta.env.VITE_API_URL

// token 只放在記憶體變數裡：重新整理頁面就要重新登入，但不會留在瀏覽器的儲存空間
let token = null

export function setToken(value) {
  token = value
}

// 所有 API 請求都走這裡：有 token 就帶上 Authorization 標頭
export async function api(path, options = {}) {
  const headers = { ...options.headers }
  if (token) headers.Authorization = `Bearer ${token}`
  if (options.body) headers['Content-Type'] = 'application/json'

  const res = await fetch(`${API_URL}${path}`, { ...options, headers })
  const data = res.status === 204 ? null : await res.json()
  if (!res.ok) throw new Error(data.error)
  return data
}
