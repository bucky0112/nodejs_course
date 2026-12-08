# 第 14 單元 · 帳密登入（session 版）：讓 todo 有主人

> 實戰日第 1 個單元（45 分鐘）。延續[第 11 堂](../11-prisma-basics/)的 Prisma 版 todo app。

> ⚠️ 這個單元是新主題，**先不用 AI 工具**。登入是最容易出資安問題的地方，每一行都要自己看懂。

---

## ① 這個單元你會做出什麼、搞懂什麼

**做出**：註冊、登入、登出三支 API；沒登入不能碰 `/todos`，登入後只看得到自己的 todo。

**搞懂**：
- 為什麼密碼不能存原文，bcrypt 的雜湊和「加密」差在哪
- session 是什麼：伺服器記住你是誰，瀏覽器只拿到一張寫著編號的 cookie
- 怎麼用一個 middleware 保護一整組路由
- 為什麼查別人的 todo 要回 404 而不是 403

---

## ② 前置檢查

- [ ] 完成[第 11 堂](../11-prisma-basics/)，手上有接了 PostgreSQL 的 todo app（或直接複製[第 11 堂完成版](../11-prisma-basics/完成版/)）。
- [ ] `psql` 連得上本機的 PostgreSQL。

---

## ③ 工作坊

**→ [開始工作坊](./工作坊.md)**

| 步驟 | 你會做到 | 檢查點 |
|---|---|---|
| 0 | 移除用不到、也沒有保護的 `/notes` | — |
| 1–2 | 新增 `users` 表、讓 todo 屬於使用者 | A |
| 3 | 註冊：用 bcrypt 雜湊密碼 | B |
| 4–5 | 設定 session、登入、登出 | C |
| 6–7 | 用 middleware 保護路由、todo 只看得到自己的 | D（完成版） |

完成版放在 [`完成版/`](./完成版/)。

---

## ④ 驗收 + 挑戰

> ✏️ **課堂練習**：做完工作坊後，試[課堂練習](./課堂練習.md)：自己加一支「修改密碼」的 API。

### 驗收：確認你的成果能跑

```bash
cd 完成版
npm install                        # 會自動執行 prisma generate
cp .env.example .env               # 再把 DATABASE_URL、SESSION_SECRET 改成你自己的
createdb todo_auth
npx prisma migrate dev
npm run dev
```

逐一確認（`-c` 把 cookie 存進檔案、`-b` 把 cookie 帶上）：

- [ ] `POST /auth/register` 回 201，回應裡沒有密碼
- [ ] 同一個 email 再註冊回 409；密碼少於 8 個字元回 400
- [ ] `POST /auth/login` 帳密正確回 200，回應標頭有 `Set-Cookie`
- [ ] email 不存在、密碼錯誤，都回 401 而且訊息一模一樣
- [ ] 沒帶 cookie 打 `GET /todos` 回 401
- [ ] `GET /notes` 回 404（已移除）
- [ ] 兩個帳號各自登入，互相看不到對方的 todo；直接用 id 去查對方的 todo 回 404
- [ ] `POST /auth/logout` 回 204，之後 `GET /auth/me` 回 401
- [ ] `psql` 查 `users` 表，`password_hash` 是一串 `$2b$` 開頭的字，不是原本的密碼

### 挑戰（可選，加深理解）

1. **重啟就登出**：登入後重啟伺服器，再打 `GET /auth/me`。為什麼變成 401？查查 `connect-pg-simple`，它解決了什麼問題。
2. **看 cookie**：用瀏覽器的開發者工具看 `connect.sid`，確認它有 `HttpOnly`。在 Console 輸入 `document.cookie`，看得到它嗎？
3. **擋暴力破解**：有人寫程式一直試密碼怎麼辦？查查 `express-rate-limit`，想想要掛在哪條路由上。

---

**下一個單元 → [第 15 單元 · JWT](../15-jwt/)**
