# 第 24 單元 · Server Actions 與表單：不寫 API 也能改資料

> 第二天「Next.js 介紹」第 5 個單元（1 小時）。從這個單元的 [`起始版/`](./起始版/) 開始，不需要前面單元的程式碼。

> ⚠️ 這個單元是新主題，**先不用 AI 工具**。

---

## ① 這個單元你會做出什麼、搞懂什麼

**做出**：`/todos` 頁面可以新增、切換完成、刪除 todo。標題空白或超過 200 字時，錯誤訊息顯示在輸入框下方，剛剛打的字還在。把瀏覽器的 JavaScript 關掉，新增表單照樣能用。

**搞懂**：
- **Server Action**：寫在 `'use server'` 檔案裡的函式，表單可以直接把它當 `action`，不用寫 API、不用 `fetch`
- 驗證為什麼一定要在伺服器做
- `useActionState`：把 Server Action 的回傳值（錯誤訊息）顯示在表單上
- `revalidatePath`：資料改了之後，讓頁面重新渲染

對照第一天：要做同樣的事，需要 `POST /todos` 路由、前端 `fetch`、處理回應、更新 state。這裡一個函式就做完。

---

## ② 前置檢查

- [ ] 寫過 HTML 表單，知道 `<input name="title">` 送出時的欄位名稱從哪來。
- [ ] 知道 Server Component 可以直接用 Prisma 查資料庫（[第 23 單元](../23-prisma-in-server-components/)，起始版已經做好）。
- [ ] 本機 PostgreSQL 能用。

> 💡 這個專案的 Prisma 已經寫在 `package.json`，`npm install` 就好。自己開新專案時要寫明 7 版：`npm install --save-dev prisma@7`、`npm install @prisma/client@7 @prisma/adapter-pg@7`（npm 上的預設版本已經是 8 的測試版）。

---

## ③ 工作坊

**→ [開始工作坊](./工作坊.md)**

| 步驟 | 你會做到 | 檢查點 |
|---|---|---|
| 0 | 準備起始版：第 23 單元的完成版 | A |
| 1 | 第一個 Server Action：切換完成、刪除 | B |
| 2 | 新增表單：伺服器端驗證 | C |
| 3 | `useActionState`：把錯誤顯示在表單上 | D |
| 4 | 關掉 JavaScript 試試看 | E（完成版） |

完成版放在 [`完成版/`](./完成版/)。

---

## ④ 驗收 + 挑戰

> ✏️ **課堂練習**：做完工作坊後，試[課堂練習](./課堂練習.md)：在單筆頁面加上「修改標題」表單。

### 驗收：確認你的成果能跑

```bash
cd 完成版
npm install
cp .env.example .env               # DATABASE_URL 的帳號密碼改成你自己的，資料庫名稱改成 nextjs_actions_check
createdb nextjs_actions_check
npm run db:migrate
npm run db:seed
npm run dev
```

在瀏覽器打開 `http://localhost:3000/todos`：

- [ ] 新增「買牛奶」，清單馬上出現；`psql nextjs_actions_check -c "select title from todos"` 也查得到
- [ ] 按某一筆的「完成」，那一筆加上刪除線、按鈕變成「改回未完成」；按「刪除」那一筆就不見了
- [ ] 只輸入空白送出：表單下方出現「請輸入待辦事項」，輸入框裡的空白還在，資料筆數沒變
- [ ] 輸入 201 個字送出：出現「待辦事項最多 200 個字」，輸入框裡的字還在，資料筆數沒變
- [ ] 關掉瀏覽器的 JavaScript（Chrome：開發者工具 → ⌘⇧P／Ctrl+Shift+P → 輸入 `Disable JavaScript`），重新整理後新增「寫作業」，頁面重新載入後看得到它
- [ ] `npm run build` 成功

### 挑戰（可選，加深理解）

1. **`useFormStatus`**：「新增中…」現在是用 `useActionState` 的第三個值做的。查查 React 的 `useFormStatus`，什麼情況下要用它？
2. **樂觀更新**：按「完成」到畫面更新之間有一點延遲。查查 React 的 `useOptimistic`，讓按鈕一按畫面就先變。
3. **Server Action 也是一個網址**：打開開發者工具的 Network，按「刪除」時送出的是什麼請求？送到哪個網址？這代表什麼安全問題？（下一個單元會處理）

---

**下一個單元 → [第 25 單元 · Auth.js 登入與部署](../25-authjs-and-vercel/)**
