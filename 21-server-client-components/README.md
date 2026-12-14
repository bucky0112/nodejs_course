# 第 21 單元 · Server 與 Client Components：這段程式在哪裡跑？

> 第二天「Next.js 介紹」第 2 個單元（1.5 小時）。從這個單元的 [`起始版/`](./起始版/) 開始，不需要前面單元的程式碼。

> ⚠️ 這個單元是新主題，**先不用 AI 工具**。

---

## ① 這個單元你會做出什麼、搞懂什麼

**做出**：`/todos` 清單上方多了「全部／未完成／已完成」三個按鈕，按了只顯示對應的 todo，不會重新載入頁面。

**搞懂**：
- **Server Component**：`app/` 底下的元件預設都是，只在伺服器執行，可以直接 `await` 拿資料，程式碼不會送到瀏覽器
- **Client Component**：檔案第一行寫 `'use client'`，程式碼會送到瀏覽器，才能用 `useState`、`onClick`
- 從 Server Component 傳給 Client Component 的 props 必須能轉成 JSON，函式不行
- 為什麼這件事是「React 也能做全端」的關鍵：同一個專案裡，有些元件在伺服器跑、有些在瀏覽器跑

對照第一天第 19 單元：React 前端（瀏覽器）和 Express API（伺服器）是兩個專案、要處理 CORS。這裡兩邊寫在同一個專案。

---

## ② 前置檢查

- [ ] 會用 `useState` 和 `onClick`（React 課程）。
- [ ] 知道 `app/todos/page.js` 對應 `/todos`、`[id]` 是動態路由（[第 20 單元](../20-nextjs-app-router/)，起始版已經做好）。

---

## ③ 工作坊

**→ [開始工作坊](./工作坊.md)**

| 步驟 | 你會做到 | 檢查點 |
|---|---|---|
| 0 | 準備起始版：第 20 單元的頁面，資料改由 `lib/todos.js` 提供 | A |
| 1 | 在頁面印 log，看它印在哪裡 | B |
| 2 | 試著在 Server Component 用 `useState`，看錯誤訊息 | C |
| 3 | 寫 `'use client'` 的篩選元件 | D |
| 4 | 傳 props 過邊界：什麼能傳、什麼不能 | E（完成版） |

完成版放在 [`完成版/`](./完成版/)。

---

## ④ 驗收 + 挑戰

> ✏️ **課堂練習**：做完工作坊後，試[課堂練習](./課堂練習.md)：在篩選按鈕上顯示每一種的筆數，並加一個「只看標題含某個字」的搜尋框。

### 驗收：確認你的成果能跑

```bash
cd 完成版
npm install
npm run dev
```

- [ ] `curl -s -o /dev/null -w '%{http_code}\n' http://localhost:3000/todos` 印出 `200`，而且跑 `npm run dev` 的終端機多了一行 `[TodosPage] 在伺服器讀到 4 筆 todo`
- [ ] `curl -s http://localhost:3000/todos | grep -c 'export async function getTodos'` 印出 `0`：`lib/todos.js` 的程式碼沒有送到瀏覽器
- [ ] 瀏覽器打開 `/todos`，按「已完成」只剩兩筆已完成的；按「全部」回到四筆
- [ ] 按篩選按鈕時，開發者工具的 Network 分頁沒有出現新的頁面請求（Doc）
- [ ] `npm run build` 成功

### 挑戰（可選，加深理解）

1. **`npm run build` 時那行 log**：build 的輸出裡也出現了 `[TodosPage] 在伺服器讀到 4 筆 todo`，但之後 `npm start` 再打開 `/todos`，終端機卻沒有印。為什麼？（提示：路由表上 `/todos` 前面的符號）
2. **Client Component 也會在伺服器跑一次**：在 `TodoFilter` 裡也加一行 `console.log`，看它印在哪裡（終端機？瀏覽器？兩邊都有？）。查查「SSR」和「hydration」。
3. **`server-only` 套件**：如果有人不小心在 Client Component 裡 import 了只能在伺服器跑的程式（例如之後的資料庫連線），要怎麼讓它在建置時就報錯？

---

**下一個單元 → [第 22 單元 · Route Handlers](../22-route-handlers/)**
