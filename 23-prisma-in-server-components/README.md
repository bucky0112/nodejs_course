# 第 23 單元 · 在 Server Component 直接查資料庫

> 第二天「Next.js 介紹」第 4 個單元（1 小時）。從這個單元的 [`起始版/`](./起始版/) 開始，不需要前面單元的程式碼。

> ⚠️ 這個單元是新主題，**先不用 AI 工具**。

---

## ① 這個單元你會做出什麼、搞懂什麼

**做出**：`/todos` 和 `/todos/<編號>` 的資料改從 PostgreSQL 讀出來。用 `psql` 新增一筆，重新整理頁面就看得到。

**搞懂**：
- Server Component 可以**直接查資料庫**：不用寫 API、不用 `fetch`，也不用擔心 CORS
- 為什麼資料庫的連線字串不會跑到瀏覽器
- Prisma Client 為什麼要做成「整個 app 只有一個」
- `export const dynamic = 'force-dynamic'` 這一行在防什麼（這一天唯一碰到快取的地方）

對照第一天：第 11 堂要 route → controller → service → Prisma 一路接到資料庫，前端再 `fetch` API。這裡頁面本身就在伺服器上，一行 `await prisma.todo.findMany()` 就拿到資料。

---

## ② 前置檢查

- [ ] 用過 Prisma 的 `schema.prisma`、migration、`findMany`（[第 11 堂](../11-prisma-basics/)）。
- [ ] 本機 PostgreSQL 能用，`createdb`、`psql` 指令找得到（[第 9 堂](../09-postgresql-basics/)）。
- [ ] 知道 `app/` 底下的元件預設是 Server Component（[第 21 單元](../21-server-client-components/)）。

> 💡 **Prisma 要裝 7 版**。2026 年 12 月時 npm 上 Prisma 的預設版本（`latest`）已經是 8 的 RC 測試版，直接 `npm install prisma` 會裝到它。起始版的 `package.json` 已經寫好 `^7.10.1`，`npm install` 就好；自己開新專案時，安裝指令要寫明版本：
>
> ```bash
> npm install --save-dev prisma@7
> npm install @prisma/client@7 @prisma/adapter-pg@7
> ```

---

## ③ 工作坊

**→ [開始工作坊](./工作坊.md)**

| 步驟 | 你會做到 | 檢查點 |
|---|---|---|
| 0 | 準備起始版：建資料庫、migration、種子資料 | A |
| 1 | `lib/prisma.js`：整個 app 共用一個 Prisma Client | B |
| 2 | `/todos` 直接查資料庫 | C |
| 3 | `/todos/[id]` 用 id 查，找不到回 404 | D |
| 4 | `force-dynamic`：部署後資料不會停在建置那一刻 | E |
| 5 | 確認連線字串沒有送到瀏覽器 | F（完成版） |

完成版放在 [`完成版/`](./完成版/)。

---

## ④ 驗收 + 挑戰

> ✏️ **課堂練習**：做完工作坊後，試[課堂練習](./課堂練習.md)：在 `/todos` 顯示完成進度，並讓清單可以用網址切換排序。

### 驗收：確認你的成果能跑

```bash
cd 完成版
npm install
cp .env.example .env               # DATABASE_URL 的帳號密碼改成你自己的，資料庫名稱改成 nextjs_todos_check
createdb nextjs_todos_check        # 用和工作坊不同的資料庫，不會和你自己的專案混在一起
npm run db:migrate
npm run db:seed
npm run dev
```

- [ ] `curl -s http://localhost:3000/todos` 的輸出含三筆種子資料的標題：「從資料庫讀出來的第一筆」「頁面直接查資料庫」「不用另外寫 API」
- [ ] `psql nextjs_todos_check -c "insert into todos (title) values ('用 psql 加的')"` 之後，重新請求 `/todos` 就看得到「用 psql 加的」
- [ ] `curl -s -o /dev/null -w '%{http_code}\n' http://localhost:3000/todos/999999` 印出 `404`
- [ ] 把 `.env` 改名成 `.env.bak` 再 `npm run dev`，終端機印出含 `DATABASE_URL` 的錯誤、伺服器沒有啟動（`curl` 連不上）；改回 `.env` 就恢復
- [ ] 按 Ctrl+C 停掉 dev，`npm run build && npm start`：路由表上 `/todos` 是 `ƒ`；再用 `psql` 加一筆，重新請求 `/todos` 看得到
- [ ] `grep -r "nextjs_todos_check" .next/static` 沒有任何輸出

> 💡 **缺少環境變數時會怎樣**：`instrumentation.js` 的 `register()` 在伺服器啟動時檢查 `DATABASE_URL`。少了它，`npm run dev` 會印出 `Error: An error occurred while loading instrumentation hook: 缺少環境變數：DATABASE_URL。請照 .env.example 建立 .env`，然後整個程序結束，不會半開著等請求。

### 挑戰（可選，加深理解）

1. **`select`**：`/todos` 只用到 `id`、`title`、`completed`，`createdAt` 沒用到。用 Prisma 的 `select` 只查需要的欄位。
2. **N+1**：如果清單上每一筆都要顯示「作者名稱」（另一張表），在 `todos.map` 裡面每一筆各查一次會怎樣？Prisma 要怎麼一次查完？（[第 12 堂](../12-prisma-relations-integration/)）
3. **換成 TypeScript 會怎樣**：Prisma 產生的 `generated/prisma/client.ts` 本身就是 TypeScript。如果這個專案是 TypeScript，`todo.title` 打錯成 `todo.titel` 會在什麼時候被發現？

---

**下一個單元 → [第 24 單元 · Server Actions 與表單](../24-server-actions-forms/)**
