# 第 20 單元 · App Router 入門：資料夾就是網址

> 第二天「Next.js 介紹」第 1 個單元（1 小時）。從這個單元的 [`起始版/`](./起始版/) 開始，不需要前面單元的程式碼。

> ⚠️ 這個單元是新主題，**先不用 AI 工具**。

---

## ① 這個單元你會做出什麼、搞懂什麼

**做出**：一個有四個頁面的 todo 網站：首頁、`/about`、`/todos` 清單、`/todos/1` 單筆頁面。每一頁上方都有同一條導覽列，網址打錯會看到自己寫的「找不到這個頁面」。

**搞懂**：
- Next.js 的 App Router：`app/` 底下的**資料夾就是網址**，裡面的 `page.js` 就是那一頁
- `layout.js` 為什麼適合放導覽列
- 動態路由 `[id]`：一個檔案處理 `/todos/1`、`/todos/2`……
- `<Link>` 和 `<a>` 的差別
- 404 頁面怎麼來的：`not-found.js` 與 `notFound()`

對照第一天：Express 要自己寫 `app.get('/todos/:id', ...)`；Next.js 用資料夾和檔案名稱表達同一件事。

---

## ② 前置檢查

- [ ] `node -v` 是 22.18 以上。
- [ ] 寫過 React 元件、看得懂 JSX（React 課程）。
- [ ] 知道路由參數 `/todos/:id` 是什麼意思（[第 3 堂](../03-express-basics-and-routing/)）。

> 💡 **起始版是怎麼來的**：用 `npx create-next-app@16.5.1 my-app --js --app --empty --no-tailwind --no-eslint --no-src-dir --no-agents-md` 建立，再把 `next.config.mjs` 換成這門課的設定、加上 `app/globals.css`。你不用自己跑這個指令，直接從起始版開始。

---

## ③ 工作坊

**→ [開始工作坊](./工作坊.md)**

| 步驟 | 你會做到 | 檢查點 |
|---|---|---|
| 0 | 準備起始版，認識專案結構 | A |
| 1 | 新增 `/about`：資料夾就是網址 | B |
| 2 | 在 `layout.js` 放共用導覽列 | C |
| 3 | `/todos` 清單，用 `<Link>` 連到每一筆 | D |
| 4 | 動態路由 `/todos/[id]` | E |
| 5 | 找不到的頁面：`not-found.js` | F（完成版） |

完成版放在 [`完成版/`](./完成版/)。

---

## ④ 驗收 + 挑戰

> ✏️ **課堂練習**：做完工作坊後，試[課堂練習](./課堂練習.md)：自己加一個 `/todos/[id]/edit` 頁面，以及一個只有 todo 相關頁面才有的子導覽列。

### 驗收：確認你的成果能跑

```bash
cd 完成版
npm install
npm run dev
```

另開一個終端機：

- [ ] `curl -s -o /dev/null -w '%{http_code}\n' http://localhost:3000/` 印出 `200`；`/about`、`/todos`、`/todos/1` 也都是 `200`
- [ ] `/todos/999`（不存在的編號）和 `/no-such-page`（不存在的網址）都是 `404`
- [ ] 瀏覽器打開 `http://localhost:3000/todos`，四個頁面上方都有同一條導覽列
- [ ] 在 `/todos` 點任一筆會進到 `/todos/<編號>`，畫面不會整頁閃白重新載入
- [ ] `/todos/999` 顯示的是 `app/not-found.js` 的內容「找不到這個頁面」
- [ ] `npm run build` 成功，最後的路由表列出 `/`、`/about`、`/todos`、`/todos/[id]`

### 挑戰（可選，加深理解）

1. **`npm run build` 的路由表**：`/todos` 前面是 `○`，`/todos/[id]` 前面是 `ƒ`。查查這兩個符號的意思，為什麼動態路由預設是 `ƒ`？
2. **`generateStaticParams`**：查這個函式做什麼。加上它之後，`/todos/[id]` 在路由表的符號會變成什麼？
3. **路由群組**：資料夾名稱寫成 `(marketing)` 加括號，會不會出現在網址上？什麼時候用得到？

---

**下一個單元 → [第 21 單元 · Server 與 Client Components](../21-server-client-components/)**
