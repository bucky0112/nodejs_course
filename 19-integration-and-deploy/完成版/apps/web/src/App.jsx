import { useEffect, useState } from 'react'
import { api, setToken } from './api.js'
import { LoginForm } from './components/LoginForm.jsx'
import { TodoList } from './components/TodoList.jsx'

// Google 登入完成後，API 會把我們導回 CLIENT_URL/#token=xxx。
// 在畫面出現之前讀一次：有 token 就收下，然後把它從網址列清掉，才不會留在瀏覽紀錄裡
function readTokenFromUrl() {
  const hash = new URLSearchParams(window.location.hash.slice(1))
  if (!hash.has('token')) return false
  setToken(hash.get('token'))
  window.history.replaceState(null, '', window.location.pathname)
  return true
}

const hasTokenOnLoad = readTokenFromUrl()

export function App() {
  const [me, setMe] = useState(null)
  const [message, setMessage] = useState('')

  async function loadMe() {
    setMe(await api('/auth/me'))
  }

  // 從 Google 回來時已經有 token，直接查「我是誰」
  useEffect(() => {
    if (hasTokenOnLoad) loadMe().catch((err) => setMessage(err.message))
  }, [])

  async function handleLogin(token) {
    setToken(token)
    await loadMe()
  }

  function handleLogout() {
    setToken(null) // JWT 的登出：把 token 丟掉就好，不用通知伺服器
    setMe(null)
  }

  return (
    <>
      <h1>todo app</h1>
      <p>這是 React 前端，由 Vite 在 5173 提供；API 是另一個服務，跑在 3000。兩者是不同的來源。</p>
      <p className="message" role="status">{message}</p>

      {me ? (
        <>
          <section>
            <h2>目前登入的人</h2>
            <p>
              Email：<strong>{me.email}</strong>（id：{me.id}）
            </p>
            <button type="button" onClick={handleLogout}>登出</button>
          </section>
          <TodoList onError={setMessage} />
        </>
      ) : (
        <LoginForm onLogin={handleLogin} onMessage={setMessage} />
      )}
    </>
  )
}
