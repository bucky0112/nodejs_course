import { useState } from 'react'
import { api, googleLoginUrl } from '../api.js'

export function LoginForm({ onLogin, onMessage }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    onMessage('')
    try {
      const data = await api('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) })
      await onLogin(data.token)
    } catch (err) {
      onMessage(err.message)
    }
  }

  async function handleRegister() {
    onMessage('')
    try {
      await api('/auth/register', { method: 'POST', body: JSON.stringify({ email, password }) })
      onMessage('註冊成功，請按「登入」')
    } catch (err) {
      onMessage(err.message)
    }
  }

  return (
    <section>
      <h2>登入</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            Email <input type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
        </div>
        <div>
          <label>
            密碼 <input type="password" required minLength={8} autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </label>
        </div>
        <button type="submit">登入</button>
        <button type="button" onClick={handleRegister}>用這組帳密註冊</button>
      </form>
      <p>或是</p>
      <a href={googleLoginUrl}>用 Google 登入</a>
    </section>
  )
}
