// Auth.js（next-auth v5）的設定：用 Google 登入，登入狀態存在加密的 cookie（JWT），不建資料表。
// 第 16 單元手刻的三步（導向 Google、用 code 換 token、問使用者是誰）都由這裡的 Google provider 處理。
// Google 的用戶端編號和密鑰會自動從 AUTH_GOOGLE_ID、AUTH_GOOGLE_SECRET 讀取。
import NextAuth from 'next-auth'
import Google from 'next-auth/providers/google'

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [Google],
  session: { strategy: 'jwt' },
  callbacks: {
    // 登入成功的那一次才有 account。account.providerAccountId 是 Google 帳號的編號（sub），
    // 同一個 Google 帳號每次登入都一樣。不設定的話，Auth.js 每次登入都會產生一個新的亂數 id
    jwt({ token, account }) {
      if (account) {
        token.sub = account.providerAccountId
      }
      return token
    },
    // auth() 回傳的 session 預設沒有 id，把 token 裡的 sub 放進去，查 todo 時要用
    session({ session, token }) {
      session.user.id = token.sub
      return session
    },
    // proxy.js 會呼叫這個：回傳 false 就把使用者導向登入頁
    authorized({ auth }) {
      return Boolean(auth?.user)
    },
  },
})
