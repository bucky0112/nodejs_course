# Node.js + Express 後端開發實戰：範例程式碼

這是《Node.js + Express 後端開發實戰（含 PostgreSQL + Prisma）》課程的範例 repo，25 個資料夾對應課程的 13 堂正課、實戰日的 6 個單元，與第二天「Next.js 介紹」的 6 個單元。正課你會**一路把同一個 todo app 養大**：從原生 http 伺服器開始，換成 Express、加上 middleware 與錯誤處理、整理成三層架構，再接上 PostgreSQL 與 Prisma。實戰日改成**每個單元一個獨立的小專案**，分別學登入、上傳圖片、部署上線。第二天換成 Next.js，看同一個 React 專案怎麼一路做到頁面、API、資料庫、表單、登入與部署。

> 🗂️ 舊版內容（Drizzle 版，含 Session、JWT、OAuth、S3 上傳、Supabase、Railway 部署、Docker 章節）保存在 [`v1-drizzle` tag](https://github.com/bucky0112/nodejs_course/tree/v1-drizzle)。

---

## 每一堂長什麼樣

每一堂（與每個單元）的資料夾都有：

| 檔案 | 內容 |
|---|---|
| `README.md` | 這堂會做出什麼、前置檢查、驗收清單與挑戰題 |
| `工作坊.md` | 跟著做的步驟，每個里程碑有一個檢查點 |
| `課堂練習.md` | 沒有逐步指引、自己寫的練習 |
| `起始版/` | 只有實戰日與第二天（第 14–25 單元）有：這個單元的起點，從這裡開始做 |
| `完成版/` | 這堂結束時的程式碼，卡關時可以比對 |

`concepts/` 是概念卡：短、獨立的「為什麼」說明，工作坊會在對應的步驟連過去，課後也能單獨複習。

---

## 課程地圖

| 堂次 | 資料夾 | 你會做到 |
|---|---|---|
| 1 | [Node.js 核心概念與環境](./01-nodejs-core-and-modules/) | ESM 與 CommonJS、npm、內建模組、原生 http 伺服器 |
| 2 | [非同步處理與事件迴圈](./02-async-and-event-loop/) | callback / Promise / async-await、事件迴圈的執行順序 |
| 3 | [Express 入門與路由設計](./03-express-basics-and-routing/) | todo app 起點：路由、`req.params` / `query` / `body` |
| 4 | [Middleware 應用](./04-middleware/) | 內建、第三方（morgan）、自訂與路由層級 middleware |
| 5 | [RESTful API 設計](./05-restful-api-design/) | 完整 CRUD、狀態碼、PUT vs PATCH、API 對照表 |
| 6 | [錯誤處理機制](./06-error-handling/) | 錯誤處理 middleware、`HttpError`、拆成 routes / controllers / services |
| 7（選讀） | [AI 輔助生成 API 架構](./07-ai-assisted-api-scaffolding/) | 把規則寫成 `AGENTS.md`，請 AI 產生 `/notes`，自己審查 |
| 8（選讀） | [測試與驗證 API](./08-testing-and-validation/) | vitest + supertest，審查 AI 寫的測試 |
| 9 | [PostgreSQL 基礎](./09-postgresql-basics/) | 關聯模型、SQL CRUD、JOIN |
| 10 | [PostgreSQL 進階](./10-postgresql-advanced/) | 交易、index 與 EXPLAIN、正規化、psql |
| 11 | [Prisma 入門](./11-prisma-basics/) | schema.prisma、migration，把 todo 存進資料庫 |
| 12（選讀） | [Prisma 關聯與整合](./12-prisma-relations-integration/) | 清單（1:N）、標籤（M:N）、`include` |
| 13 | [綜合實作專案](./13-final-project/) | 測試資料庫、資料層規則，和 AI 一起完成新功能 |

標示**選讀**的堂次課堂上不講，教材完整保留給想自學的人：第 7 堂與第 13 堂的 AI 內容改由實戰日第 18 單元取代，第 8 堂的自動化測試由另一門 TDD 課程負責，第 12 堂給分組專案有用到 Prisma 關聯的組別。

### 實戰日（第 14–19 單元，共 7 小時）

一天內學分組專案用得到的功能。長度不一，所以叫「單元」不叫「堂」。

每個單元**各自獨立**：從自己的 `起始版/` 開始，裡面只有這個主題需要的程式碼，不需要先做完前一個單元。哪個單元卡住了，下一個單元照樣能從頭開始。

| 單元 | 資料夾 | 時數 | 你會做到 |
|---|---|---|---|
| 14 | [帳密登入（session 版）](./14-session-auth/) | 0.75h | bcrypt 雜湊密碼、session、用 middleware 保護路由 |
| 15 | [JWT](./15-jwt/) | 1h | 和第 14 單元同一個起點，做出 JWT 版，對照兩者的差異 |
| 16 | [Google OAuth 登入](./16-google-oauth/) | 1.5h | 不用登入套件，手刻 authorization code flow |
| 17 | [上傳圖片到 S3](./17-upload-to-s3/) | 1.5h | 一個小圖庫：multer 收檔、先存本機再改傳 AWS S3 |
| 18 | [AI 實測](./18-ai-browser-testing/) | 0.5h | 寫 skill 讓 AI 操作瀏覽器，實測第 17 單元的上傳 |
| 19 | [前後端串接與部署](./19-integration-and-deploy/) | 1.75h | monorepo 與 React 前端、CORS、環境變數、部署到 Render |

各單元的起點：

| 單元 | `起始版/` 已經有 | 你要做的 |
|---|---|---|
| 14、15 | Express + Prisma，`users` 表（兩個單元同一個起點） | 註冊、登入、保護 `GET /auth/me` |
| 16 | `users` 表、session、測試頁 | Google 登入的三個步驟 |
| 17 | `images` 表、`GET /images`、測試頁 | `POST /images`：本機儲存與 S3 |
| 18 | 直接用第 17 單元的完成版 | 寫 skill，不改程式 |
| 19 | 拆好的 monorepo：JWT 登入 + todo 的 API、React 前端 | CORS、部署設定、上線 |

### 第二天：Next.js 介紹（第 20–25 單元，共 7 小時）

這一天只有一個目標：**讓你看到 React 也能做全端**。第 19 單元的 React 前端和 Express API 是兩個專案、要處理 CORS、分開部署；這一天全部寫在同一個 Next.js 專案裡，由淺至深：第 20–21 單元仍是前端，第 22–23 單元寫 API、查資料庫，第 24–25 單元做表單、登入、部署。Next.js 的細節（快取、streaming）只帶過。

和實戰日一樣，每個單元**各自獨立**，從自己的 `起始版/` 開始。範例都用 JavaScript，Next.js 16.5.1、React 19.3.1，版本寫死在 `package.json`。

| 單元 | 資料夾 | 時數 | 你會做到 |
|---|---|---|---|
| 20 | [App Router 入門](./20-nextjs-app-router/) | 1h | 資料夾就是網址：`layout`、動態路由 `[id]`、`<Link>`、`not-found` |
| 21 | [Server 與 Client Components](./21-server-client-components/) | 1.5h | 哪段程式在伺服器跑、哪段在瀏覽器跑；`'use client'` 的篩選按鈕 |
| 22 | [Route Handlers](./22-route-handlers/) | 1h | 用 `route.js` 寫第 5 堂那組 todo API，和 Express 版對照 |
| 23 | [在 Server Component 直接查資料庫](./23-prisma-in-server-components/) | 1h | 頁面裡直接 `await prisma.todo.findMany()`，不用寫 API |
| 24 | [Server Actions 與表單](./24-server-actions-forms/) | 1h | 新增、切換、刪除 todo，伺服器端驗證，關掉 JavaScript 也能用 |
| 25 | [Auth.js 登入與部署](./25-authjs-and-vercel/) | 1.5h | Google 登入、每個人只看得到自己的 todo、部署到 Vercel |

各單元的起點：

| 單元 | `起始版/` 已經有 | 你要做的 |
|---|---|---|
| 20 | `create-next-app` 建好、清空範例內容的專案 | 導覽列、`/about`、`/todos`、`/todos/[id]`、404 頁 |
| 21 | 第 20 單元的頁面，資料改由 `lib/todos.js` 提供 | 在伺服器印 log、`'use client'` 的篩選元件 |
| 22 | 第 21 單元的頁面，`lib/todos.js` 多了新增、修改、刪除 | `app/api/todos/` 的五個 API |
| 23 | Prisma schema、migration、種子資料、頁面骨架 | `lib/prisma.js`、兩個頁面直接查資料庫 |
| 24 | 第 23 單元的完成版 | 三個 Server Action 與表單 |
| 25 | 第 24 單元的完成版，`todos` 多了 `userId`、裝好 `next-auth` | Auth.js、`proxy.js`、todo 綁使用者、部署 |

### todo app 的成長弧

```
第 1 堂   原生 http       → 感受沒有框架有多囉嗦
第 3 堂   Express         → 記憶體 todo：列表、單筆、新增
第 4 堂   middleware      → morgan、驗證、404
第 5 堂   RESTful         → 補上 PATCH、DELETE
第 6 堂   錯誤處理        → 統一錯誤出口，拆成三層
第 7 堂   AI 產生 /notes  → 規則檔 + 審查
第 8 堂   測試            → npm test 一鍵驗證
第 11 堂  Prisma          → todo 存進 PostgreSQL（只改 service）
第 12 堂  關聯            → 清單與標籤
第 13 堂  全整合          → 測試資料庫、資料層規則、和 AI 加功能
```

第 2、9、10 堂不改 todo app，分別打好非同步和 SQL 的基礎。實戰日與第二天的單元各自獨立，不接續這個 todo app。

---

## 這門課怎麼用 AI

AI 是**放大器**：你的基礎越好，越能用好 AI；還看不懂程式碼時就用 AI，放大的是錯誤。

| 堂次 | AI 的角色 |
|---|---|
| 1–6 | 不用 AI，先建立判斷程式碼對不對的能力 |
| 7–8（選讀） | 把前 6 堂的規則寫成規則檔，請 AI 產生程式碼與測試，自己審查 |
| 9–12 | 新主題（SQL、Prisma），先不用 AI，親手學會 |
| 13 | AI 協作的步驟是選讀：把資料層規則加進規則檔，再和 AI 協作 |
| 14–17、19 | 新主題（登入、上傳、部署），先不用 AI，親手學會 |
| **18** | **課堂上的 AI 內容**：上傳親手寫過之後，寫 skill 讓 AI 操作瀏覽器實測 |
| 20–25 | 新框架（Next.js），先不用 AI，親手學會 |

**AI 產生的程式碼，你能解釋才採納。**

---

## 概念卡索引

**Node / Express**
- [ESM vs CommonJS](./concepts/esm-vs-cjs.md) · [Node.js 的非同步機制](./concepts/非同步機制.md)
- [Express Middleware](./concepts/express-middleware.md) · [HTTP 狀態碼](./concepts/http-狀態碼.md) · [Express 的錯誤處理](./concepts/express-錯誤處理.md)
- [分層架構](./concepts/分層架構.md)

**資料庫**
- [SQL 關聯與 JOIN](./concepts/sql-關聯與join.md) · [SQL 交易](./concepts/sql-交易.md)
- [ORM 是什麼](./concepts/orm-是什麼.md) · [migration](./concepts/migration.md) · [Prisma 關聯查詢](./concepts/prisma-關聯查詢.md)

**環境 / 工具**
- [Windows 指令對照](./concepts/windows-指令對照.md)（Windows 使用者必看）

---

## 技術棧

- **Runtime**：Node.js 22.18 以上（全程 ESM）
- **框架**：Express 5
- **測試**：vitest + supertest（第 8、13 堂）
- **登入**：bcrypt、express-session（第 14、16 單元）、jsonwebtoken（第 15、19 單元）
- **上傳**：multer、AWS S3
- **資料庫**：PostgreSQL
- **ORM**：Prisma 7
- **第二天**：Next.js 16（App Router）、React 19、Auth.js v5（beta）、Vercel

---

## 環境需求

- **Node.js 22.18 以上**（`node -v` 確認；建議用 [nvm](https://github.com/nvm-sh/nvm) 管理版本）
- **PostgreSQL 16 以上**（第 9 堂起需要；本機安裝或用 Docker 都可以）
- 一個能打 API 的工具：VS Code REST Client、Postman，或終端機的 `curl`
- 第 7、8、13 堂（選讀）：一個能讀寫專案檔案的 AI 開發工具（例如 Claude Code、Codex、GitHub Copilot 的 agent 模式）
- 實戰日：Google 帳號（第 16 單元）、AWS 帳號（第 17 單元，要手機驗證，可能會要求綁信用卡）、Render 帳號（第 19 單元）；第 18 單元需要能操作瀏覽器的 AI 工具，沒有的話看講師示範
- 第二天：能 push 的 GitHub 帳號、Vercel 帳號（用 GitHub 登入即可）、第 16 單元的 Google OAuth 用戶端、第 19 單元的 Render PostgreSQL（過期的話改用 Neon 帳號）

> 🪟 **Windows 使用者**：課程指令以 macOS / Linux（bash）為基準，有幾個地方（`curl`、`cp`、`psql`）在 Windows 寫法不同。開課前先看 [Windows 指令對照](./concepts/windows-指令對照.md)。

## 快速開始

```bash
# 從第 1 堂開始：讀 README.md，跟著 工作坊.md 動手做
cd 01-nodejs-core-and-modules

# 想直接跑某一堂的成果，進它的 完成版/（第 11 堂起要先設定資料庫，見該堂 README；第 20 單元起是 Next.js，同樣 npm run dev）
cd 06-error-handling/完成版
npm install
npm run dev
```
