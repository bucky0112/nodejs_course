# 第 16 單元 · Google OAuth 登入：不用自己管密碼

> 實戰日第 3 個單元（1.5 小時）。延續[第 15 單元](../15-jwt/)的 JWT 版登入，加上「用 Google 登入」。

> ⚠️ 這個單元是新主題，**先不用 AI 工具**。

---

## ① 這個單元你會做出什麼、搞懂什麼

**做出**：一個「用 Google 登入」的連結。點下去到 Google 登入，回來後拿到和帳密登入一樣的 JWT。另外有一個測試頁可以在瀏覽器實際操作。

**搞懂**：
- OAuth 的 authorization code flow 三個步驟各在做什麼
- `client secret` 為什麼只能放在伺服器
- `state` 在防什麼
- OAuth 只負責「確認你是誰」，之後還是用我們自己的 JWT

這個單元**不用 passport 之類的登入套件**，直接用 `fetch` 呼叫 Google。套件會把三個步驟包起來，第一次學要先看得到每一步。

---

## ② 前置檢查

- [ ] 完成[第 15 單元](../15-jwt/)（或直接複製[第 15 單元完成版](../15-jwt/完成版/)）。
- [ ] 有一個可以登入 [Google Cloud Console](https://console.cloud.google.com/) 的 Google 帳號。

---

## ③ 工作坊

**→ [開始工作坊](./工作坊.md)**

| 步驟 | 你會做到 | 檢查點 |
|---|---|---|
| 1 | 在 Google Cloud Console 建立 OAuth 用戶端 | A |
| 2 | 設定環境變數、調整 `users` 表 | B |
| 3 | 第 1 步：把使用者導向 Google | C |
| 4–5 | 第 2、3 步：用 code 換使用者資料、找到或建立使用者 | D |
| 6 | 加上測試頁，在瀏覽器走完整個流程 | E（完成版） |

完成版放在 [`完成版/`](./完成版/)。

---

## ④ 驗收 + 挑戰

> ✏️ **課堂練習**：做完工作坊後，試[課堂練習](./課堂練習.md)：用同樣的三個步驟接上 GitHub 登入。

### 驗收：確認你的成果能跑

```bash
cd 完成版
npm install
cp .env.example .env               # 填入 DATABASE_URL、JWT_SECRET 與三個 GOOGLE_ 開頭的變數
createdb todo_oauth
npx prisma migrate dev
npm run dev
```

不需要 Google 帳號就能確認的：

- [ ] `curl -i http://localhost:3000/auth/google` 回 302，`Location` 是 `accounts.google.com` 開頭，網址上有 `client_id`、`redirect_uri`、`response_type=code`、`scope`、`state`
- [ ] 同一個回應有 `Set-Cookie: oauth_state=...; HttpOnly`，值和網址上的 `state` 一樣
- [ ] `curl -i -b "oauth_state=right" "http://localhost:3000/auth/google/callback?code=abc&state=wrong"` 回 400
- [ ] 少了任何一個 `GOOGLE_` 開頭的變數，`npm run dev` 馬上結束並說出少了哪個

需要在瀏覽器操作的：

- [ ] 打開 `http://localhost:3000/`，點「用 Google 登入」，在 Google 同意後回到測試頁，畫面顯示你的 Google email
- [ ] 回來之後網址列沒有留下 `#token=...`
- [ ] 先用密碼註冊一個和 Google 帳號相同的 email，再用 Google 登入，`users` 表只有一筆資料，而且 `google_id` 被補上了、`password_hash` 變成空的；之後用原本的密碼登入回 401

### 挑戰（可選，加深理解）

1. **拿掉 state 檢查會怎樣**：查查「OAuth login CSRF」，攻擊者可以讓受害者登入成誰的帳號？
2. **id_token**：Google 的 token 端點除了 `access_token` 還回了一個 `id_token`，它本身就是一張 JWT。貼到 jwt.io 看看裡面有什麼。有了它，還需要打 userinfo 端點嗎？
3. **PKCE**：查查 PKCE 是什麼，為什麼手機 App 和純前端的應用程式一定要用。

---

**下一個單元 → [第 17 單元 · 上傳圖片到 S3](../17-upload-to-s3/)**
