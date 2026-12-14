import Link from 'next/link'
import { auth, signIn, signOut } from '@/auth'

// app/page.js 對應網址 /，不需要登入
export default async function HomePage() {
  // 在 Server Component 裡用 auth() 讀登入狀態，沒登入時是 null
  const session = await auth()

  return (
    <>
      <h1>Todo App</h1>
      {session?.user ? (
        <>
          <p>已登入：{session.user.name}</p>
          <p>
            <Link href="/todos">看我的待辦清單</Link>
          </p>
          <form
            action={async () => {
              'use server'
              await signOut()
            }}
          >
            <button type="submit">登出</button>
          </form>
        </>
      ) : (
        <form
          action={async () => {
            'use server'
            await signIn('google', { redirectTo: '/todos' })
          }}
        >
          <button type="submit">用 Google 登入</button>
        </form>
      )}
    </>
  )
}
