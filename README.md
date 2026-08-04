# 小日子遊戲庫 · Family Play Database

給家庭使用的手機優先遊戲資料庫。開啟網頁就能查看今日共玩靈感、平日與週末計畫，或依玩具、能力、英文關鍵字搜尋。

## 目前功能

- 13 筆玩具、書本與 Toysub 項目
- 中文／英文／能力關鍵字搜尋與分類篩選
- 依 6–72 個月調整推薦度與可用項目
- 每個項目的玩法、陪玩句子、搭配建議與安全提醒
- 每件玩具可拍照或選照片存檔，照片壓縮後只保存在該裝置的瀏覽器
- 每件玩具提供 6–11 個月、12–17 個月、18–35 個月與 3–6 歲的進階玩法
- 平日 15 分鐘、週末 30 分鐘的每週規劃
- 月齡與輪替選擇只保存在使用者瀏覽器
- 純靜態 HTML、CSS、JavaScript，無建置步驟，可直接部署到 GitHub Pages
- 上傳照片後由後端 AI 辨識名稱、簡介、月齡玩法與安全提醒，先顯示草稿供管理員確認
- 預設顯示 5 組中英文陪玩句，並可依右上角寶寶月齡每次由 AI 擴充 5 組
- 逐本書籍資料庫：書名、語言、主題、適合月齡、搭配玩具、英文句型、共讀方式、目前興趣與 KidsRead 點讀標記

## 啟用 AI（Supabase Edge Function）

Gemini AI 金鑰只設定在 Supabase，不可放進 GitHub 或瀏覽器程式：

```sh
supabase secrets set GEMINI_API_KEY=你的金鑰
supabase functions deploy ai-toy-assistant
```

也可用 `GEMINI_MODEL` secret 指定模型；未設定時優先使用免費層的 `gemini-3.5-flash`，高需求或達速率限制時自動改用 `gemini-2.5-flash-lite-preview-09-2025`。部署後，已登入的家庭成員可產生月齡句子，擁有者與管理員可在照片上傳後取得可編輯的 AI 草稿。Gemini 免費層內容可能用於改善 Google 產品，請避免上傳孩子臉部、姓名或其他個資。

## 本機預覽

直接開啟 `index.html`，或在資料夾內啟動任何靜態檔案伺服器。

## GitHub Pages

Repository 設定為由 `main` branch 根目錄部署後，網站位址為：

`https://joycehakn.github.io/family-play-database/`

## 資料說明

本專案提供親子共玩整理工具，不替代兒科、職能治療或玩具製造商的個別安全建議。請依孩子發展、吞嚥習慣與產品標示全程陪伴。

年齡玩法架構參考 CDC `Learn the Signs. Act Early.` 的發展里程碑與活動建議；玩具安全提醒參考美國 CPSC 玩具及小零件指引。里程碑是觀察與陪玩靈感，不是發展診斷或標準化篩檢。
# Media Assets System（Phase A＋B）

媒體已從玩具／書籍欄位拆成獨立 `mediaAssets` Collection。舊的 `image.remoteUrl`、`photoPath`、盒裝照、賣場圖、購買證明與說明書會以可重複執行的 migration 匯入，不刪除舊欄位。

- 主圖預設順序：已驗證官方商品圖 → 已驗證官方盒裝圖 → 家庭實拍 → 家庭盒裝照 → 賣家圖片。
- 使用者手動設定的主圖優先；也可偏好家庭照片。
- 家庭照片、盒裝照、購買截圖與收據預設私人，雲端檔案使用 `family-media-private` private bucket 與 signed URL。
- 詳情頁可分組查看來源、上傳、指定主圖與刪除；備份會包含媒體 metadata，但不把雲端原始檔嵌入 JSON。
- Phase C 的官方圖片自動搜尋與下載尚未實作。

部署 Supabase 前執行：`supabase db push --linked`。這會建立 `media_assets`、RLS 與私人 Storage policies。
