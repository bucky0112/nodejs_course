import { useState } from 'react'
import { api, setToken } from './api.js'
import { LoginForm } from './components/LoginForm.jsx'
import { TodoList } from './components/TodoList.jsx'

export function App() {
  const [me, setMe] = useState(null)
  const [message, setMessage] = useState('')

  async function loadMe() {
    setMe(await api('/auth/me'))
  }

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
