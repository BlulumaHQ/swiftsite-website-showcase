# DECISIONS — swiftsite-website-showcase

新的放最上面。格式：`- YYYY-MM-DD：決定內容（為什麼）`。資料來源：README、AGENTS.md 與 git commit 訊息。

- 2027-01-01：「設計師檢查每個網站」和每週 10 個免費預覽的文案保留不改。Sony：最後定案由他把關，preview 不算。
- 2027-01-01：新增 10 頁（費用、Quick Fix、流程、Wix 比較、代管、寵物／技工／餐飲三個行業頁、兩篇文章），Sony 同意直接上線。不做城市頁（內容重複）。新頁面不寫「設計師逐一檢查後才寄出」，因為預覽現在是 30 分鐘內自動寄出。
- 2026-12-31：新增 /insights 文章區（只有英文，跟網站一致）和第一篇〈What a rebuild keeps〉；入口在頁尾。Sony 通過內容和配圖後同意發佈。
- 2026-12-24：preview 連結縮短成 `/p/店名-6碼`（Sony 核准，跟 SwiftLift 同一套）；舊連結照樣能開。過期後 `/pv/…` 原始頁也一起關，改帶到重新開放頁。
- 2026-12-24：表單加 Turnstile（只驗證送出，不擋爬蟲）；可疑 lead 由 client-journey 擋下，不寄信也不做 AI preview，等 Sony 按信裡的按鈕。
- 2026-12-12：UI QA：桌面 logo 48px，低於 14px 的文字提高，短筆電隱藏 hero 步驟讓表單按鈕留在首屏。
- 2026-12-10：首頁 meta description ≤155 字元，After 預覽圖與設計師照片加 alt 文字。
- 2026-12-10：加入 IndexNow key 檔與 `npm run indexnow` 部署後通知腳本。
- 2026-12-10：預覽檢視器改為「Concept style」列、2 天倒數、Buy Now，自動首頁概念服務於 `/pv`。
- 2026-12-09：新增 $99 Website Quick Fix。
- 2026-11-28：OG 分享圖與 README 的 $99 改為 $199。
- 2026-11-27：SwiftSite 設定費 $99 改為 $199（全站）。
- 2026-11-27：加入 Microsoft Clarity、Google Ads 轉換與 ChatGPT Ads pixel。
- 2026-11-25：新增 sitemap.xml（含圖片）與 robots Sitemap；創辦人照片改 WebP 並用描述性檔名。
- 2026-11-24：Initial Salon 連到其真實網域 initialsalon.ca。
- 2026-11-23：預覽關閉頁：可重開（48 小時）或留言。
- 2026-11-23：建立 SwiftSite 客戶流程：審稿（上線 + 2 輪修改）、上線表單、lead 進 client-journey。
- 2026-11-23：首頁加 3 個簡單步驟、每週預覽上限與更清楚的步驟時間。
- 2026-11-19：SwiftSite 託管 $25/月，更新 FAQ、前後對照作品區、隱私與條款。
- 2026-11-19：新增 `llms.txt`（AI 可讀的網站摘要）。
- 2026-11-18：作品集每個客戶只顯示一個最終網站，只連到真實網域。
- 2026-11-18：lead 表單要求 email，API 拒絕沒有有效 email 的提交；網址表單接到 n8n lead workflow。
- 2026-11-18：wrangler 加空的 `previews` 區塊，讓分支預覽可部署。
- 2026-11-16：CMS 的 A/B 項目群組成 study，標示客戶選了哪一個。

## 早期（日期不明）
- 只先做英文首頁，第一版不做測試或稽核流程（README 原始需求，沒有日期）。
- 不改寫已推送的 git 歷史（AGENTS.md，沒有日期）。
