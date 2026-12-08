# 第 14 單元 · 帳密登入（session 版）

> 實戰日第 1 個單元（45 分鐘）。從這個單元的 [`起始版/`](./起始版/) 開始，不需要前面堂次的程式碼。

> ⚠️ 這個單元是新主題，**先不用 AI 工具**。登入是最容易出資安問題的地方，每一行都要自己看懂。

---

## ① 這個單元你會做出什麼、搞懂什麼

**做出**：註冊、登入、登出三支 API，和一支要登入才能看的 `GET /auth/me`。

**搞懂**：
- 為什麼密碼不能存原文，bcrypt 的雜湊和「加密」差在哪
- session 是什麼：伺服器記住你是誰，瀏覽器只拿到一張寫著編號的 cookie
- 怎麼用一個 middleware 保護一整組路由

---

## ② 前置檢查

- [ ] 會用 Prisma 建表、跑 migration（[第 11 堂](../11-prisma-basics/)）。
- [ ] `psql` 連得上本機的 PostgreSQL。
- [ ] 起始版跑得起來（工作坊步驟 0）。

---

## ③ 工作坊

**→ [開始工作坊](./工作坊.md)**

| 步驟 | 你會做到 | 檢查點 |
|---|---|---|
| 0 | 準備起始版：裝套件、建 `users` 表 | A |
| 1 | 註冊：用 bcrypt 雜湊密碼 | B |
| 2–3 | 設定 session、登入、登出 | C |
| 4 | 用 middleware 保護路由 | D（完成版） |

完成版放在 [`完成版/`](./完成版/)。

---

## ④ 驗收 + 挑戰

> ✏️ **課堂練習**：做完工作坊後，試[課堂練習](./課堂練習.md)：自己加一支「修改密碼」的 API。

### 驗收：確認你的成果能跑

```bash
cd 完成版
npm install                        # 會自動執行 prisma generate
cp .env.example .env               # 再把 SESSION_SECRET 改成你自己的；DATABASE_URL 的資料庫名稱改成 auth_session_check
createdb auth_session_check        # 用和工作坊不同的資料庫，不會和你自己的專案混在一起
npx prisma migrate dev
npm run dev
```

逐一確認（`-c` 把 cookie 存進檔案、`-b` 把 cookie 帶上）：

- [ ] `POST /auth/register` 回 201，回應裡沒有密碼
- [ ] 同一個 email 再註冊回 409；密碼少於 8 個字元回 400
- [ ] `POST /auth/login` 帳密正確回 200，回應標頭有 `Set-Cookie`
- [ ] email 不存在、密碼錯誤，都回 401 而且訊息一模一樣
- [ ] 沒帶 cookie 打 `GET /auth/me` 回 401；帶著登入拿到的 cookie 回 200
- [ ] `POST /auth/logout` 回 204，之後 `GET /auth/me` 回 401
- [ ] 把 `src/app.js` 的 `maxAge` 暫時改成 `1000 * 10`，重新登入後等 11 秒打 `GET /auth/me` 回 401（做完改回 7 天）
- [ ] `psql` 查 `users` 表，`password_hash` 是一串 `$2b$` 開頭的字，不是原本的密碼

### 挑戰（可選，加深理解）

1. **重啟就登出**：登入後重啟伺服器，再打 `GET /auth/me`。為什麼變成 401？查查 `connect-pg-simple`，它解決了什麼問題。
2. **看 cookie**：用瀏覽器的開發者工具看 `connect.sid`，確認它有 `HttpOnly`。在 Console 輸入 `document.cookie`，看得到它嗎？
3. **擋暴力破解**：有人寫程式一直試密碼怎麼辦？查查 `express-rate-limit`，想想要掛在哪條路由上。

---

**下一個單元 → [第 15 單元 · JWT](../15-jwt/)**
