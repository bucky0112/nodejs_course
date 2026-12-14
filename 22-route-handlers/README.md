# 第 22 單元 · Route Handlers：在 Next.js 裡寫 API

> 第二天「Next.js 介紹」第 3 個單元（1 小時）。從這個單元的 [`起始版/`](./起始版/) 開始，不需要前面單元的程式碼。

> ⚠️ 這個單元是新主題，**先不用 AI 工具**。

---

## ① 這個單元你會做出什麼、搞懂什麼

**做出**：第 5 堂那一組 todo REST API，這次寫在 Next.js 裡：`GET`、`POST /api/todos`，`GET`、`PATCH`、`DELETE /api/todos/:id`，狀態碼和第 5 堂一模一樣。同一個專案裡，`/todos` 是給人看的頁面，`/api/todos` 是給程式呼叫的 API。

**搞懂**：
- `route.js` 和 `page.js` 的差別：一個回 JSON（或任何資料），一個回頁面
- 匯出的函式名稱就是 HTTP 方法
- Express 的 `req`、`res` 在這裡變成 Web 標準的 `Request` 和 `Response`
- 什麼時候還需要寫 API：給手機 App、其他網站、或 `curl` 呼叫時

---

## ② 前置檢查

- [ ] 寫過第 5 堂的 todo API，知道 200、201、204、400、404 各用在哪裡（[第 5 堂](../05-restful-api-design/)）。
- [ ] 會用 `curl` 送 JSON（`-H 'Content-Type: application/json' -d '...'`）。
- [ ] 知道 `app/todos/[id]/page.js` 是動態路由（[第 20 單元](../20-nextjs-app-router/)）。

---

## ③ 工作坊

**→ [開始工作坊](./工作坊.md)**

| 步驟 | 你會做到 | 檢查點 |
|---|---|---|
| 0 | 準備起始版：頁面和 `lib/todos.js` 的新增、修改、刪除函式都已經做好 | A |
| 1 | `GET /api/todos`：第一個 Route Handler | B |
| 2 | `POST /api/todos`：讀 body、驗證、回 201 | C |
| 3 | `/api/todos/[id]`：`GET`、`PATCH`、`DELETE`，先 404 再 400 | D |
| 4 | 和第 5 堂的 Express 版並排對照 | E（完成版） |

完成版放在 [`完成版/`](./完成版/)。

---

## ④ 驗收 + 挑戰

> ✏️ **課堂練習**：做完工作坊後，試[課堂練習](./課堂練習.md)：讓 `GET /api/todos` 支援 `?completed=true` 篩選，並加上 `PUT` 整筆取代。

### 驗收：確認你的成果能跑

```bash
cd 完成版
npm install
npm run dev
```

**重新啟動之後**（資料放在記憶體，重新啟動會回到三筆），依序執行：

| 請求 | 預期 |
|---|---|
| `curl -i http://localhost:3000/api/todos` | `200`，三筆 todo 的陣列 |
| `curl -i -X POST http://localhost:3000/api/todos -H 'Content-Type: application/json' -d '{"title":"買牛奶"}'` | `201`，`{"id":4,"title":"買牛奶","completed":false}` |
| 同上，body 改成 `{"title":"   "}` | `400`，`{"error":"title 必填，且必須是非空字串"}` |
| 同上，body 改成 `{}` | `400` |
| `curl -i http://localhost:3000/api/todos/1` | `200`，第 1 筆 |
| `curl -i http://localhost:3000/api/todos/999` | `404`，`{"error":"找不到這筆 todo"}` |
| `curl -i -X PATCH http://localhost:3000/api/todos/1 -H 'Content-Type: application/json' -d '{"completed":true}'` | `200`，第 1 筆的 `completed` 變成 `true` |
| `curl -i -X PATCH http://localhost:3000/api/todos/999 -H 'Content-Type: application/json' -d '{"completed":"yes"}'` | `404`（先檢查存在，才檢查 body） |
| `curl -i -X PATCH http://localhost:3000/api/todos/1 -H 'Content-Type: application/json' -d '{"completed":"yes"}'` | `400`，`{"error":"completed 必須是布林值"}` |
| `curl -i -X DELETE http://localhost:3000/api/todos/1` | `204`，沒有 body |
| `curl -i http://localhost:3000/api/todos/1` | `404` |

- [ ] 上表每一列都符合
- [ ] 用 `POST` 新增一筆之後，瀏覽器打開 `/todos` 看得到它
- [ ] `npm run build` 成功，路由表有 `/api/todos` 和 `/api/todos/[id]`

### 挑戰（可選，加深理解）

1. **錯誤處理集中**：第 6 堂用一個錯誤處理 middleware 統一回錯誤。Route Handler 沒有 middleware，`{ error: ... }` 的回應寫了很多次。寫一個小函式 `jsonError(status, message)` 讓它短一點。
2. **CORS**：另一個網址（例如第 19 單元的 React 前端 `http://localhost:5173`）用 `fetch` 呼叫這個 API 會怎樣？Route Handler 要怎麼加上 `Access-Control-Allow-Origin`？
3. **頁面要不要呼叫自己的 API**：`/todos` 頁面可以 `fetch('http://localhost:3000/api/todos')`，也可以像現在一樣直接呼叫 `getTodos()`。哪個比較好？為什麼？（下一個單元會回答）

---

**下一個單元 → [第 23 單元 · 在 Server Component 直接查資料庫](../23-prisma-in-server-components/)**
