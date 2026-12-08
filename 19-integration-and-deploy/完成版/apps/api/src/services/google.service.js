// 和 Google 溝通的三件事：組出導向網址、用 code 換 token、用 token 拿使用者資料。
// 這裡不用任何登入套件，直接用 fetch 呼叫 Google 的端點，看得到每一步在做什麼。
import { env } from '../config/env.js'
import { HttpError } from '../lib/httpError.js'

const AUTH_URL = 'https://accounts.google.com/o/oauth2/v2/auth'
const TOKEN_URL = 'https://oauth2.googleapis.com/token'
const USERINFO_URL = 'https://openidconnect.googleapis.com/v1/userinfo'

// 第 1 步：使用者要被帶去的 Google 登入頁網址
export function buildAuthUrl(state) {
  const params = new URLSearchParams({
    client_id: env.googleClientId, // 告訴 Google 是哪個應用程式
    redirect_uri: env.googleRedirectUri, // 登入完要把使用者帶回哪裡
    response_type: 'code', // 要的是一次性的授權碼，不是直接給 token
    scope: 'openid email profile', // 要取得哪些資料
    state, // 我們自己產生的隨機字串，回來時要原封不動帶回來
  })
  return `${AUTH_URL}?${params}`
}

// 第 2 步：拿 Google 給的 code，加上只有伺服器知道的 client secret，換成 access token
async function exchangeCode(code) {
  const res = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      code,
      client_id: env.googleClientId,
      client_secret: env.googleClientSecret,
      redirect_uri: env.googleRedirectUri,
      grant_type: 'authorization_code',
    }),
  })
  if (!res.ok) {
    // 把 Google 的說法印在 log 方便排查，但不回給使用者
    console.error('Google token 端點回應失敗：', res.status, await res.text())
    throw new HttpError(502, '向 Google 驗證失敗')
  }
  const { access_token: accessToken } = await res.json()
  return accessToken
}

// 第 3 步：用 access token 問 Google「這個人是誰」
async function fetchProfile(accessToken) {
  const res = await fetch(USERINFO_URL, {
    headers: { Authorization: `Bearer ${accessToken}` },
  })
  if (!res.ok) {
    console.error('Google userinfo 端點回應失敗：', res.status, await res.text())
    throw new HttpError(502, '向 Google 取得使用者資料失敗')
  }
  // 回傳的資料有 sub（Google 的使用者編號）、email、email_verified、name 等
  return res.json()
}

export async function getProfileFromCode(code) {
  const accessToken = await exchangeCode(code)
  return fetchProfile(accessToken)
}
