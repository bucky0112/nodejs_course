# 第 19 單元 · 前後端串接與部署：讓別人也用得到

> 實戰日第 6 個單元（1 小時 45 分鐘）。從這個單元的 [`起始版/`](./起始版/)（已經拆好的前端 + API）開始，不需要前面單元的程式碼。

> ⚠️ 這個單元是新主題，**先不用 AI 工具**。

---

## ① 這個單元你會做出什麼、搞懂什麼

**做出**：一個 repo 裝兩個 app（monorepo）：`apps/api` 是有 JWT 登入的 todo API，`apps/web` 是寫好的 React 前端。解決瀏覽器擋下跨來源請求的問題，最後把 API 和前端從同一個 repo 各自部署到 Render，拿到一個別人打得開的網址。

**搞懂**：
- monorepo 與 npm workspaces：一個 repo 怎麼裝兩個 app、指令怎麼指定給哪個 app
- 前端呼叫 API 的三個地方：統一的請求函式、API 網址的環境變數、收下 token
- 「來源」（origin）是什麼，CORS 錯誤到底是誰擋的
- 前端帶 token 和帶 cookie，CORS 的設定差在哪
- 哪些設定要抽成環境變數，本機和線上各設成什麼
- 部署時「建置」和「啟動」各做什麼事，migration 什麼時候跑

---

## ② 前置檢查

- [ ] 會用 Prisma 跑 migration（[第 11 堂](../11-prisma-basics/)）；知道 JWT 是放在 `Authorization: Bearer` 標頭帶的（[第 15 單元](../15-jwt/)）。
- [ ] 有 GitHub 帳號，會建立 repo 並 push（部署平台會從 GitHub 拉程式碼）。
- [ ] 已註冊 [Render](https://render.com/) 帳號。

---

## ③ 工作坊

**→ [開始工作坊](./工作坊.md)**

| 步驟 | 你會做到 | 檢查點 |
|---|---|---|
| 0 | 準備起始版，看懂 monorepo 與 npm workspaces，一個指令同時啟動兩邊 | A |
| 1 | 讀懂前端呼叫 API 的三個地方 | B |
| 2 | 在 React 前端註冊，看到 CORS 錯誤 | C |
| 3 | 加上 `cors`，只允許自己的前端 | D |
| 4 | 盤點兩個 app 的環境變數、準備部署用的指令、push 到 GitHub | E |
| 5–6 | 在 Render 建立資料庫與 API 服務（Web Service） | F |
| 7 | 從同一個 repo 部署前端（Static Site），API 改成允許線上的前端 | G |
| 8 | 線上實際用一次 | H（完成版） |

完成版放在 [`完成版/`](./完成版/)。

---

## ④ 分組專案最常卡的地方

| 現象 | 原因 | 怎麼處理 |
|---|---|---|
| 瀏覽器 Console 出現 `blocked by CORS policy` | 前端的來源不在後端允許的名單 | 確認後端 `CLIENT_URL` 和前端網址**完全一樣**（`http`/`https`、port、結尾不能有斜線） |
| 用 Postman 或 curl 都正常，只有瀏覽器不行 | CORS 是瀏覽器的規則，其他工具不檢查 | 這不代表後端沒問題，照上一列處理 |
| 預檢請求（`OPTIONS`）回 401 或 404 | `cors()` 放在驗證或路由的後面 | 把 `app.use(cors(...))` 移到最前面 |
| 本機正常，上線後登入壞掉 | 線上的環境變數沒設，或還是本機的值 | 逐一核對[工作坊步驟 4](./工作坊.md) 的表格 |
| 改了 `VITE_API_URL`，前端還是打舊的網址 | `VITE_` 變數在啟動或 build 時就寫進程式了 | 重新執行 `npm run dev`；線上的前端在 Render 按 Manual Deploy 重新 build |
| 線上的前端打開了，登入時 Console 出現 CORS 錯誤 | API 的 `CLIENT_URL` 還是 `http://localhost:5173`，或結尾多了斜線 | 改成前端的線上網址，等 API 重新部署完 |
| 線上前端呼叫 API 都被 CORS 擋 | API 的 `CLIENT_URL` 填成了 API **自己**的網址 | `CLIENT_URL` 是「允許哪個前端」，填前端的網址（`VITE_API_URL` 才是填 API 的網址） |
| 線上的前端去呼叫 `localhost:3000` | 前端服務沒設 `VITE_API_URL`，或設了之後沒有重新 build | 在前端服務設好後按 Manual Deploy |
| 部署前端之後，本機的前端連不上線上的 API | `CLIENT_URL` 只放了線上前端一個來源 | 本機開發時 `VITE_API_URL` 指回 `http://localhost:3000`；要同時允許多個來源見課堂練習 |
| `npm run dev` 只有 `[api]` 或只有 `[web]` 的輸出 | 另一邊啟動失敗，或 port 被占用 | 往上捲找那一邊的錯誤訊息；`[web]` 出現 `Found another Vite dev process for this project` 表示同一個專案還有另一個 `npm run dev` 在跑，`Port 5173 is in use` 表示別的程式占了 5173，都是先關掉那個程式 |
| 改了 `apps/api/.env`（例如 `CLIENT_URL`），API 的行為沒變 | `npm run dev` 的 `--watch` 只看程式檔，不看 `.env` | 按 Ctrl+C 再重新 `npm run dev` |
| Render 出現 `No workspaces found` 或 `Cannot find module` | Root Directory 填了 `apps/api` | Root Directory 留白，指令用 `-w apps/api` 指定 |
| 加了 Google 登入（第 16 單元），上線後出現 `redirect_uri_mismatch` | Google Cloud Console 沒有加上線上的 callback 網址 | 新增一筆線上的重新導向 URI，並更新 `GOOGLE_REDIRECT_URI` |
| 加了上傳（第 17 單元），上線後圖片過一陣子不見 | 用了 `STORAGE_DRIVER=local`，重新部署時磁碟被清空 | 線上一律用 `s3` |
| 部署後第一個請求要等很久 | 免費方案的服務閒置一段時間會休眠，第一個請求要等它醒來 | 展示前先打一次把它叫醒 |

---

## ⑤ 驗收 + 挑戰

> ✏️ **課堂練習**：做完工作坊後，試[課堂練習](./課堂練習.md)：允許多個前端來源，並加一個健康檢查端點。

### 驗收：確認你的成果能跑

```bash
cd 完成版
npm install                                   # 在根目錄裝一次，兩個 app 的套件都會裝好
cp apps/api/.env.example apps/api/.env        # 填入 JWT_SECRET；DATABASE_URL 的資料庫名稱改成 todo_deploy_check
cp apps/web/.env.example apps/web/.env
createdb todo_deploy_check                    # 用和工作坊不同的資料庫，不會和你自己的專案混在一起
npm run db:deploy -w apps/api                 # 套用 migration（不會詢問、不會產生新的 migration）
npm run dev                                   # 同時啟動 API（3000）與前端（5173）
```

本機確認：

- [ ] 瀏覽器開 `http://localhost:5173/` 可以註冊、登入、新增 todo，Console 沒有 CORS 錯誤
- [ ] `curl -i -X OPTIONS http://localhost:3000/todos -H "Origin: http://localhost:5173" -H "Access-Control-Request-Method: POST"` 回 204，並有 `Access-Control-Allow-Origin: http://localhost:5173`
- [ ] `curl -i http://localhost:3000/todos -H "Origin: http://evil.example"` 的回應**沒有** `Access-Control-Allow-Origin`
- [ ] `http://localhost:3000/` 回 404（API 不提供網頁）
- [ ] `PORT=4000 npm start -w apps/api` 會監聽 4000
- [ ] `npm run build -w apps/web` 產生 `apps/web/dist/index.html`
- [ ] 少了 `CLIENT_URL`，重新 `npm run dev` 時 `[api]` 印出少了哪個變數，API 不會啟動

線上確認：

- [ ] `curl -i https://<API>.onrender.com/todos` 回 401 與 `{"error":"請先登入"}`
- [ ] 打開 `https://<前端>.onrender.com/`，註冊、登入、新增 todo 都成功，Console 沒有 CORS 錯誤
- [ ] API 重新部署一次，剛剛新增的 todo 還在

### 挑戰（可選，加深理解）

1. **加上前端路由會怎樣**：如果前端用了 react-router，有 `/todos/1` 這種網址，在 Static Site 上直接打開或重新整理那個網址會出現 404。為什麼本機 `npm run dev` 不會？Render 的 Static Site 要加什麼設定才能解決？
2. **重新整理後還記得登入**：現在登入後按重新整理，就會回到登入畫面。改成重新整理後還是登入狀態；按登出，或重新整理時 token 已經失效，都會回到登入畫面。做完想一想：這樣做多了什麼風險？

   <details>
   <summary>提示</summary>

   - 先找 token 放在哪裡：`apps/web/src/api.js` 的 `let token = null`。重新整理會把整支 JavaScript 重新執行一次，這個變數就回到 `null`。
   - 瀏覽器裡有什麼地方，重新整理之後資料還在？查 `localStorage` 的 `setItem`、`getItem`、`removeItem`。
   - 只要改兩個檔案：`api.js` 負責存與讀，`App.jsx` 負責「一打開頁面，有 token 就去查 `/auth/me`」（用 `useEffect`，可以參考 `TodoList.jsx` 一打開就載入清單的寫法）。
   - 存進去之後，別忘了另外兩個時機：按登出時要刪掉；重新整理時 token 已經過期（`JWT_EXPIRES_IN`）或被改壞，`/auth/me` 會回 401，這時也要刪掉並回到登入畫面，不然使用者會卡在錯誤訊息。
   - 測試方法：登入 → 重新整理（還在）→ 登出 → 重新整理（不在）→ 在 DevTools 的 Application → Local Storage 把 token 改成亂碼 → 重新整理（回到登入畫面）。
   - 風險：頁面上任何一段 JavaScript 都讀得到 `localStorage`。如果網站有 XSS 漏洞，token 就會被偷走。下一題的 cookie 做法就是為了解決這件事。

   </details>

3. **改用 cookie 帶登入狀態**：如果登入狀態放在 cookie（像第 14 單元），跨來源時前端的 `fetch` 和後端的 `cors`、cookie 設定各要加什麼？為什麼這時 `origin` 不能設成 `*`？
4. **`origin: '*'` 可以嗎**：公開資料的 API（例如天氣）常這樣設。我們的 API 這樣設會有什麼問題？

---

**實戰日到這裡結束。** 回到[課程地圖](../README.md)。
