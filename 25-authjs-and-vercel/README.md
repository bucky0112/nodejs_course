# 第 25 單元 · Auth.js 登入與部署到 Vercel

> 第二天「Next.js 介紹」第 6 個單元（1.5 小時）。從這個單元的 [`起始版/`](./起始版/) 開始，不需要前面單元的程式碼。

> ⚠️ 這個單元是新主題，**先不用 AI 工具**。

> ⚠️ **Auth.js v5 目前仍是 beta 版**（套件名稱 `next-auth`，這個專案寫死 `5.0.0-beta.32`）。之後的 beta 可能改 API，跟著這份教材做的時候不要升級；自己的專案要用時，先看 [Auth.js 官方文件](https://authjs.dev/) 確認目前的版本狀態。

---

## ① 這個單元你會做出什麼、搞懂什麼

**做出**：首頁有「用 Google 登入」按鈕，登入後每個人只看得到、只改得到自己的 todo；沒登入打開 `/todos` 會被帶去登入頁。最後把整個專案部署到 Vercel，有一個大家都打得開的網址。

**搞懂**：
- 第 16 單元手刻的三個步驟，Auth.js 幫你做掉了哪些
- `proxy.js`（Next.js 16 以前叫 `middleware.js`）：請求進到頁面之前先檢查
- 為什麼有了 `proxy.js`，每個 Server Action 還是要自己檢查登入
- 資料「綁使用者」：查詢和修改都要加上 `userId` 條件
- 部署 Next.js：Vercel 的設定、環境變數、Google 的 redirect URI

---

## ② 前置檢查

- [ ] 做過第 16 單元，有一組 Google OAuth 用戶端（沒做過也可以，工作坊步驟 1 會說明怎麼建）。
- [ ] 知道 Server Action 和 `revalidatePath`（[第 24 單元](../24-server-actions-forms/)，起始版已經做好）。
- [ ] 有 GitHub 帳號，會把專案 push 上去。
- [ ] 有 [Vercel](https://vercel.com/) 帳號（用 GitHub 登入即可）。
- [ ] 第 19 單元在 Render 建的 PostgreSQL 還在；或有 [Neon](https://neon.tech/) 帳號（Render 免費資料庫過期時用）。

> 💡 這個專案的 Prisma 已經寫在 `package.json`，`npm install` 就好。自己開新專案時要寫明 7 版：`npm install --save-dev prisma@7`、`npm install @prisma/client@7 @prisma/adapter-pg@7`（npm 上的預設版本已經是 8 的測試版）。Auth.js 一樣要寫明版本：`npm install next-auth@5.0.0-beta.32`。

---

## ③ 工作坊

**→ [開始工作坊](./工作坊.md)**

| 步驟 | 你會做到 | 檢查點 |
|---|---|---|
| 0 | 準備起始版：第 24 單元的完成版，`todos` 多了 `userId` 欄位、已裝好 `next-auth` | A |
| 1 | Google 用戶端加一組 redirect URI、設定三個環境變數 | B |
| 2 | `auth.js`：用 Google 登入，對照第 16 單元 | C |
| 3 | 首頁的登入、登出按鈕 | D |
| 4 | `proxy.js`：沒登入不能進 `/todos` | E |
| 5 | todo 綁使用者，Server Action 自己再檢查一次 | F |
| 6 | 部署到 Vercel | G（完成版） |

完成版放在 [`完成版/`](./完成版/)。

---

## ④ 驗收 + 挑戰

> ✏️ **課堂練習**：做完工作坊後，試[課堂練習](./課堂練習.md)：做一個顯示登入者資料的 `/profile` 頁面，並加上「清除已完成」按鈕。

### 驗收：確認你的成果能跑

```bash
cd 完成版
npm install
cp .env.example .env               # DATABASE_URL 資料庫名稱改成 nextjs_auth_check；填入 AUTH_SECRET 與兩個 AUTH_GOOGLE_ 開頭的變數
createdb nextjs_auth_check
npm run db:migrate
npm run dev
```

不需要 Google 帳號就能確認的（三個 `AUTH_` 變數用 `.env.example` 的假值也可以）：

- [ ] `curl -s -o /dev/null -w '%{http_code}\n' http://localhost:3000/` 印出 `200`，畫面有「用 Google 登入」
- [ ] `curl -i http://localhost:3000/todos` 回 `307`，`location` 是 `/api/auth/signin?callbackUrl=...`
- [ ] `curl -s http://localhost:3000/api/auth/providers` 列出 `google`
- [ ] 把 `.env` 的 `AUTH_GOOGLE_ID` 那一行刪掉再 `npm run dev`：印出含 `AUTH_GOOGLE_ID` 的錯誤，伺服器沒有啟動

需要在瀏覽器用真的 Google 帳號操作的：

- [ ] 首頁按「用 Google 登入」，在 Google 同意後回到 `/todos`
- [ ] 新增一筆 todo，`psql nextjs_auth_check -c "select title, user_id from todos"` 看得到它，`user_id` 是一長串數字（你的 Google 帳號編號）
- [ ] 登出再用同一個 Google 帳號登入，剛剛的 todo 還在
- [ ] 換另一個 Google 帳號登入，看不到上一個帳號的 todo

### 部署到 Vercel

詳細步驟在[工作坊步驟 6](./工作坊.md#步驟-6部署到-vercel)。需要設定的東西：

| 項目 | 填什麼 |
|---|---|
| 從哪裡部署 | 你自己的 GitHub repo（把做好的專案 push 上去，Vercel 匯入那個 repo） |
| Root Directory | 專案在 repo 裡的資料夾（`package.json` 所在的那一層）；專案就在 repo 根目錄的話留白 |
| Build Command | `npm run db:deploy && npm run build`（先套用 migration，再建置） |
| `DATABASE_URL` | 第 19 單元 Render PostgreSQL 的 **External Database URL**，結尾**自己加上** `?sslmode=require`（Render 複製出來的網址沒有；少了它建置會成功，但執行時連不上，Logs 顯示 `User was denied access on the database`） |
| `AUTH_SECRET` | 另外產生一組，不要和本機一樣 |
| `AUTH_GOOGLE_ID` | Google 用戶端編號（和本機同一組可以） |
| `AUTH_GOOGLE_SECRET` | Google 用戶端密鑰 |
| Google Cloud Console | 用戶端的「已授權的重新導向 URI」新增 `https://<專案>.vercel.app/api/auth/callback/google` |

> ⚠️ **Render 的免費 PostgreSQL 建立 30 天後會失效**。第 19 單元的資料庫如果已經過期，改用 [Neon](https://neon.tech/)：免費註冊、建一個專案，複製它給的連線字串（已經帶 `sslmode=require`）填進 `DATABASE_URL`，其他設定都不用改。Vercel 專案的 Storage 分頁也可以直接建立 Neon 資料庫，建好後到 Environment Variables 確認 `DATABASE_URL` 有被填上。

部署完成後：

- [ ] 打開 `https://<專案>.vercel.app/`，用 Google 登入、新增一筆 todo、登出再登入，todo 還在

### 挑戰（可選，加深理解）

1. **PKCE**：Auth.js 導向 Google 的網址沒有第 16 單元的 `state`，而是 `code_challenge`。查查 PKCE 防的是什麼，和 `state` 有什麼不同。
2. **加上 GitHub 登入**：Auth.js 加一個 provider 只要幾行。想想看：同一個人用 Google 和 GitHub 各登入一次，在這個專案裡會變成幾個使用者？為什麼？要怎麼做才能變成同一個？
3. **Preview 部署**：Vercel 每個 branch 都會有自己的網址。Google 登入在那些網址上能用嗎？為什麼？

---

**第二天結束。** 回到[範例 repo 首頁](../README.md)，或看看 `nextjs-fullstack` 課程深入 Next.js 的快取、TypeScript 與型別鏈。
