# STATUS — swiftsite-website-showcase

最後更新：2026-12-16

## 一句話
SwiftSite 的行銷首頁（英文）：加拿大服務，AI 把小型企業的現有網站重做成兩個新設計，客人選一個，$199 CAD。

## 正式網址
- https://swiftsite.ca（repo 內的網域）

## 目前狀態
上線。

## 已完成的主要功能
- 首頁：URL 輸入列取得免費預覽、3 個簡單步驟、前後對照作品區（從 Bluluma CMS 的 `portfolio_feed` 載入）、客戶見證、創辦人、速度與託管價格、FAQ、隱私與條款。
- Lead 流程：表單打 `/api/lead` 轉進 n8n lead workflow；必填有效 email、1 秒 bot 視窗、lead 事件。
- 客戶流程：審稿（上線 + 2 輪修改）、上線表單、lead 進 client-journey；預覽關閉頁（可重開 48 小時）、每週預覽上限。
- 預覽檢視器（只顯示「Concept style」列、2 天倒數、Buy Now），自動首頁概念服務於 `/pv`（2026-12-10）。
- 價格：設定費 $199（由 $99 調整，2026-11-27）、託管 $25/月、$99 Website Quick Fix（2026-12-09）。
- SEO：sitemap（含圖片）、robots、`llms.txt`、首頁 meta ≤155 字元、alt 文字、IndexNow key 檔與 `npm run indexnow`。
- 追蹤：Microsoft Clarity、Google Ads 轉換、ChatGPT Ads pixel。
- UI QA：桌面 logo 48px、低於 14px 的文字已提高、短筆電隱藏 hero 步驟讓表單按鈕留在首屏。

## 已知問題 / 未完成
- repo 內文件沒有列出。

## 下一步
- repo 內文件沒有記載下一步。

## 架構與部署
- TanStack Start（TypeScript）+ bun，Cloudflare Worker 名稱 `swiftsite`（`previews` 區塊讓分支預覽可部署）。
- 設計規格（Inter 細字重、色票、pill 按鈕）寫在 README。
- 不改寫已推送的 git 歷史（AGENTS.md）。
