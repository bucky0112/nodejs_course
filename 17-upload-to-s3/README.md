# 第 17 單元 · 上傳圖片到 S3：替 todo 加一張圖

> 實戰日第 4 個單元（1.5 小時）。延續[第 16 單元](../16-google-oauth/)，讓每筆 todo 可以附一張圖片。

> ⚠️ 這個單元是新主題，**先不用 AI 工具**。

---

## ① 這個單元你會做出什麼、搞懂什麼

**做出**：`POST /todos/:id/image` 接收圖片。先存在本機，再改成傳到 AWS S3，只改一個環境變數就能切換。

**搞懂**：
- 檔案為什麼不能用 JSON 傳，`multipart/form-data` 是什麼
- 為什麼一定要限制大小和格式，為什麼不能用使用者給的檔名
- 資料庫存的是圖片的**網址**，不是圖片本身
- 為什麼上線後不能把檔案存在伺服器的磁碟
- S3 的 bucket、key、IAM 權限各是什麼

---

## ② 前置檢查

- [ ] 完成[第 16 單元](../16-google-oauth/)（或直接複製[第 16 單元完成版](../16-google-oauth/完成版/)）。
- [ ] 已註冊 [AWS 帳號](https://aws.amazon.com/)（要手機驗證，可能會要求綁信用卡；方案選 Free plan）。還沒有的人可以先做到檢查點 C，本機儲存不需要 AWS。

---

## ③ 工作坊

**→ [開始工作坊](./工作坊.md)**

| 步驟 | 你會做到 | 檢查點 |
|---|---|---|
| 1 | todo 多一個 `imageUrl` 欄位 | A |
| 2 | 用 multer 接收圖片，限制大小與格式 | B |
| 3–4 | 存到本機、把網址寫進資料庫、在測試頁看到圖 | C |
| 5 | 了解本機儲存上線後的問題 | — |
| 6 | 在 AWS 建立 bucket 與只有最小權限的金鑰 | D |
| 7 | 加上 S3 儲存，用 `STORAGE_DRIVER` 切換 | E（完成版） |
| 8 | **課後清理：刪除 bucket 與金鑰** | F |

完成版放在 [`完成版/`](./完成版/)。

---

## ④ 驗收 + 挑戰

> ✏️ **課堂練習**：做完工作坊後，試[課堂練習](./課堂練習.md)：加上刪除圖片的功能。

### 驗收：確認你的成果能跑

```bash
cd 完成版
npm install
cp .env.example .env               # STORAGE_DRIVER 先用 local，不需要 AWS 的設定
createdb todo_upload
npx prisma migrate dev
npm run dev
```

用 `STORAGE_DRIVER="local"` 確認（先登入拿到 token、建立一筆 todo）：

- [ ] 上傳一張小於 2 MB 的 PNG 回 200，回應的 `imageUrl` 指向 `/uploads/` 底下一個亂數檔名
- [ ] 用瀏覽器開 `imageUrl` 看得到圖
- [ ] 超過 2 MB 回 413；上傳 `.txt` 回 400；沒附檔案回 400
- [ ] 上傳到別人的 todo 回 404；沒帶 token 回 401
- [ ] `STORAGE_DRIVER="ftp"` 時 `npm run dev` 馬上結束並說明只能填什麼
- [ ] `STORAGE_DRIVER="s3"` 但沒設 `S3_BUCKET` 時，`npm run dev` 馬上結束並說出少了哪個變數

用 `STORAGE_DRIVER="s3"` 確認：

- [ ] 在測試頁上傳圖片，回應的 `imageUrl` 是 `https://你的bucket.s3.區域.amazonaws.com/todos/...`
- [ ] 用瀏覽器的無痕視窗開 `imageUrl` 看得到圖
- [ ] AWS Console 的 bucket 裡，`todos/` 底下多了一個檔案

### 挑戰（可選，加深理解）

1. **副檔名可以騙人**：把一個文字檔改名成 `.png` 再上傳，會成功嗎？`file.mimetype` 是誰決定的？查查「magic bytes」和 `file-type` 這個套件。
2. **舊圖片去哪了**：同一筆 todo 上傳第二張圖，第一張還在儲存空間裡嗎？會有什麼問題？
3. **不經過伺服器上傳**：現在圖片先傳到 Express，Express 再傳到 S3，等於傳了兩次。查查 S3 的 presigned URL，它怎麼讓瀏覽器直接傳到 S3，又不用把金鑰交給前端。

---

**下一個單元 → [第 18 單元 · AI 實測](../18-ai-browser-testing/)**
