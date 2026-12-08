# 第 15 單元 · JWT：把登入狀態交給前端帶著

> 實戰日第 2 個單元（1 小時）。從這個單元的 [`起始版/`](./起始版/) 開始，跟[第 14 單元](../14-session-auth/)同一個起點，做出 JWT 版的登入。

> ⚠️ 這個單元是新主題，**先不用 AI 工具**。

---

## ① 這個單元你會做出什麼、搞懂什麼

**做出**：登入後拿到一個 token，之後每個請求用 `Authorization: Bearer <token>` 證明身分；伺服器不再記住任何登入狀態。

**搞懂**：
- JWT 的三段分別是什麼，為什麼內容看得到卻改不了
- session 和 JWT 差在「狀態放哪裡」，各自適合什麼情況
- 為什麼 token 一定要有期限
- 為什麼 JWT 沒辦法真正「登出」

---

## ② 前置檢查

- [ ] 會用 Prisma 建表、跑 migration（[第 11 堂](../11-prisma-basics/)）。
- [ ] 建議先做[第 14 單元](../14-session-auth/)，比較能體會兩種做法的差別；沒做也可以，步驟 1 直接沿用它的 `auth.service.js`。

---

## ③ 工作坊

**→ [開始工作坊](./工作坊.md)**

| 步驟 | 你會做到 | 檢查點 |
|---|---|---|
| 0 | 準備起始版 | A |
| 1 | 註冊與驗證帳密（沿用第 14 單元的 service） | B |
| 2–4 | `JWT_SECRET`、簽發 token、登入回傳 token | C |
| 5 | `requireAuth` 驗證 Bearer token、`GET /auth/me` | D |
| 6 | 看懂 token 的期限與登出 | E（完成版） |

完成版放在 [`完成版/`](./完成版/)。session 版在[第 14 單元完成版](../14-session-auth/完成版/)，兩邊從同一個起始版出發，可以直接對照。

---

## ④ session 和 JWT 怎麼選

| | session | JWT |
|---|---|---|
| 登入狀態存在哪 | 伺服器（記憶體、資料庫或 Redis） | 前端手上的 token |
| 伺服器要記住每個登入的人嗎 | 要 | 不用 |
| 每個請求怎麼帶 | 瀏覽器自動帶 cookie | 前端自己加 `Authorization` 標頭 |
| 能不能馬上讓某人登出 | 能，刪掉那筆 session | 不能，只能等 token 過期 |
| 前後端不同網域 | cookie 要另外設定才帶得過去 | 標頭照帶，沒有限制 |
| 手機 App 當前端 | 處理 cookie 比較麻煩 | 很自然 |

**沒有哪個比較好**。前後端同一個網域、需要能強制登出，session 單純又安全；前後端分開部署、或有手機 App，JWT 比較順手。第 19 單元前後端會分開部署，所以那裡用 JWT。

---

## ⑤ 驗收 + 挑戰

> ✏️ **課堂練習**：做完工作坊後，試[課堂練習](./課堂練習.md)：用 JWT 做「忘記密碼」的重設流程。

### 驗收：確認你的成果能跑

```bash
cd 完成版
npm install
cp .env.example .env               # 再把 JWT_SECRET 改成你自己的；DATABASE_URL 的資料庫名稱改成 auth_jwt_check
createdb auth_jwt_check            # 用和工作坊不同的資料庫，不會和你自己的專案混在一起
npx prisma migrate dev
npm run dev
```

- [ ] `POST /auth/login` 回 `{"token":"..."}`，回應標頭**沒有** `Set-Cookie`
- [ ] 帶 `Authorization: Bearer <token>` 打 `GET /auth/me` 回 200
- [ ] 不帶標頭、只寫 `Bearer`、寫成 `Token abc`、亂改 token 一個字，都回 401
- [ ] 把 `JWT_EXPIRES_IN` 設成 `5s`，登入後等 6 秒再打，回 401
- [ ] 把 `.env` 的 `JWT_SECRET` 拿掉再重新 `npm run dev`，印出少了 `JWT_SECRET`，伺服器不會啟動（`--watch` 會停在 `Waiting for file changes`，按 Ctrl+C 結束）
- [ ] `package.json` 裡沒有 `express-session`

### 挑戰（可選，加深理解）

1. **解開 token**：把 token 貼到 [jwt.io](https://jwt.io/)，看得到 `sub` 和 `exp`。改掉 `sub` 再拿去打 API，會發生什麼事？為什麼？
2. **token 被偷怎麼辦**：token 有效期設 7 天比較方便，但被偷走就能用 7 天。查查 access token 加 refresh token 的做法，它怎麼兼顧方便和安全。
3. **前端要把 token 存哪**：`localStorage`、記憶體變數、`httpOnly` cookie 各有什麼風險？

---

**下一個單元 → [第 16 單元 · Google OAuth 登入](../16-google-oauth/)**
