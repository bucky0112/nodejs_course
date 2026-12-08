# 第 16 單元 · Google OAuth 登入：不用自己管密碼

> 實戰日第 3 個單元（1.5 小時）。從這個單元的 [`起始版/`](./起始版/) 開始，不需要前面單元的程式碼。

> ⚠️ 這個單元是新主題，**先不用 AI 工具**。

---

## ① 這個單元你會做出什麼、搞懂什麼

**做出**：一個「用 Google 登入」的連結。點下去到 Google 登入，回來後就登入了，測試頁顯示你的 Google email。

**搞懂**：
- OAuth 的 authorization code flow 三個步驟各在做什麼
- `client secret` 為什麼只能放在伺服器
- `state` 在防什麼
- OAuth 只負責「確認你是誰」，之後怎麼記住登入（session 或 JWT）是我們自己的事

這個單元**不用 passport 之類的登入套件**，直接用 `fetch` 呼叫 Google。套件會把三個步驟包起來，第一次學要先看得到每一步。

---

## ② 前置檢查

- [ ] 會用 Prisma 建表、跑 migration（[第 11 堂](../11-prisma-basics/)）。
- [ ] 知道 session 登入是「把 `req.session.userId` 設好」（[第 14 單元](../14-session-auth/)，起始版已經做好，不用自己寫）。
- [ ] 有一個可以登入 [Google Cloud Console](https://console.cloud.google.com/) 的 Google 帳號。

---

## ③ 工作坊

**→ [開始工作坊](./工作坊.md)**

| 步驟 | 你會做到 | 檢查點 |
|---|---|---|
| 0 | 準備起始版（session、測試頁都已經做好） | A |
| 1 | 在 Google Cloud Console 建立 OAuth 用戶端、設定環境變數 | B |
| 2 | 第 ① 步：把使用者導向 Google | C |
| 3–4 | 第 ②、③ 步：用 code 換使用者資料、找到或建立使用者 | D |
| 5 | 在瀏覽器走完整個流程 | E（完成版） |

完成版放在 [`完成版/`](./完成版/)。

---

## ④ 驗收 + 挑戰

> ✏️ **課堂練習**：做完工作坊後，試[課堂練習](./課堂練習.md)：讓 state 10 分鐘後過期，並讓使用者登入後回到原本的頁面。

### 驗收：確認你的成果能跑

```bash
cd 完成版
npm install
cp .env.example .env               # 填入 SESSION_SECRET 與三個 GOOGLE_ 開頭的變數；DATABASE_URL 的資料庫名稱改成 auth_google_check
createdb auth_google_check         # 用和工作坊不同的資料庫，不會和你自己的專案混在一起
npx prisma migrate dev
npm run dev
```

不需要 Google 帳號就能確認的：

- [ ] `curl -i http://localhost:3000/auth/google` 回 302，`Location` 是 `accounts.google.com` 開頭，網址上有 `client_id`、`redirect_uri`、`response_type=code`、`scope`、`state`
- [ ] 同一個回應有 `Set-Cookie: connect.sid=...; HttpOnly`（`state` 存在 session 裡）
- [ ] 先 `curl -c cookie.txt http://localhost:3000/auth/google`，再 `curl -i -b cookie.txt "http://localhost:3000/auth/google/callback?code=abc&state=wrong"` 回 400
- [ ] 沒帶 cookie 直接打 callback 也回 400
- [ ] 少了任何一個 `GOOGLE_` 開頭的變數，重新 `npm run dev` 會印出少了哪個，伺服器不會啟動

需要在瀏覽器操作的：

- [ ] 打開 `http://localhost:3000/`，點「用 Google 登入」，在 Google 同意後回到測試頁，畫面顯示你的 Google email
- [ ] 按「登出」後回到「用 Google 登入」，`GET /auth/me` 回 401
- [ ] 登出再用 Google 登入一次，`users` 表還是只有一筆資料

### 挑戰（可選，加深理解）

1. **拿掉 state 檢查會怎樣**：查查「OAuth login CSRF」，攻擊者可以讓受害者登入成誰的帳號？
2. **id_token**：Google 的 token 端點除了 `access_token` 還回了一個 `id_token`，它本身就是一張 JWT。貼到 jwt.io 看看裡面有什麼。有了它，還需要打 userinfo 端點嗎？
3. **PKCE**：查查 PKCE 是什麼，為什麼手機 App 和純前端的應用程式一定要用。

---

**下一個單元 → [第 17 單元 · 上傳圖片到 S3](../17-upload-to-s3/)**
