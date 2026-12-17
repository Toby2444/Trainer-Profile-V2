# Toby 私人健身教練網站 V2

網站使用原生 HTML、CSS 與 JavaScript，所有圖片、圖示和測試影片都隨專案提供。無須安裝套件或執行建置指令。

## 先看兩種畫面

- **本機預覽**　解壓縮後，用 Chrome、Edge 或 Safari 開啟 `index.html`。「專業證照」會用 SAMPLE 示意圖展示放大功能。「教學成果」有兩本器材示範相簿，可以測試直橫式照片和兩支有提示音的倒數短片。相簿不會自動播放。
- **正式畫面**　在瀏覽器網址列的 `index.html` 後方加上 `?live=1` 再重新載入。如有 `#results` 等錨點，先去掉錨點。此時網站會隱藏示意內容，與 GitHub Pages 公開時相同。只有直接開啟本機檔案、localhost、127.0.0.1 或 IPv6 本機迴路位址才提供預覽。
- **目前已填入**　Toby、私人健身教練，以及 LINE、Instagram、Email、Google 表單。諮詢按鈕會帶訪客到四種平行的聯絡管道。網站沒有自行保存詢問內容或代為傳送訊息。
- **目前保留**　個人形象照、背景、教學理念、專業領域、證照、學員案例及正式網域。首屏為純黑背景，預留直式個人照位置。正式模式在有可公開的專案時，才會顯示與「課程諮詢」等重的「查看教學成果」。

## 更新內容

用文字編輯器開啟檔案，保持 UTF-8 編碼。修改後存檔、重新整理網頁，檢查電腦與手機畫面。以下路徑皆從 `index.html` 所在目錄算起。所有圖片和影片路徑都使用正斜線，大小寫要和檔名一致。

| 想修改的項目 | 檔案與用途 |
| --- | --- |
| 姓名、照片、個人背景、教學理念、專業領域、學歷、相關工作經歷、四種聯絡管道 | `js/data/profile.js` |
| 首屏短文、姓名備用文字、無 JavaScript 的 Email、SEO 及分享文案 | `index.html` |
| 專業證照 | `js/data/certificates.js` |
| 教學成果、封面、媒體清單 | `js/data/projects.js` |
| 字型、色彩、區塊與相簿外觀 | `css/base.css`、`css/layout.css`、`css/gallery.css` |
| 導覽、資料呈現、相簿操作 | `js/main.js`、`js/gallery.js` |
| 本機測試素材 | `js/samples.js`、`assets/samples/` |

### 1. 個人介紹與聯絡管道

將形象照放進 `assets/profile/`，在 `profile.js` 的 `portrait` 填入相對路徑，並以 `portraitAlt` 說明照片。建議使用 4 比 5 直式照片。桌機顯示在姓名右側，手機在按鈕下方，原圖等比例顯示。未提供照片時，虛線框只在本機預覽出現。

### 新增學歷與相關工作經歷

在同一份 `js/data/profile.js` 中修改 `education`（學歷）與 `work`（相關工作經歷）。把註解範例中大括號內的內容連同大括號複製到對應的方括號中，換成實際文字。多筆以半形逗號分隔，順序依填寫順序。每筆需有 `title`，期間 `period` 與說明 `detail` 可留白。只放可公開的資料，無須先新增證照。

聯絡入口可用 `label` 指定文字、`detail` 指定補充資訊、`url` 設定完整 HTTPS 網址。Email 使用 `email` 欄位，只填地址。增加平台可複製一組物件，空白的網址在正式模式會隱藏。Google 表單須使用填答者連結。

### 2. 新增證照

1. 將已遮蔽私人資訊的證照縮圖與清晰大圖放進 `assets/certificates/`。
2. 打開 `js/data/certificates.js`，參照檔案上方的中文欄位範例，將一組物件寫入 `window.COACH.certificates` 的方括號內。
3. 填妥名稱、核發單位、日期、說明、影像和替代文字。日期按實際精度填入，如西元年、月、日。只有 `earned` 和 `published` 皆為 `true` 且必填資料齊全時才上架。
4. 點擊縮圖可開啟大圖，點擊大圖或右上方放大按鈕可再次縮放。

### 3. 新增教學成果

1. 在 `assets/projects/` 建立不含個資的獨立資料夾，例如 `project-001/`。
2. 放入已獲授權的封面、照片、影片與必要字幕。先處理人臉、刺青、姓名、檔名、定位等可辨識資訊。建議另外輸出 16 比 9 的橫式封面，避免裁到重點。相簿中的原始媒體會完整等比例顯示。
3. 在 `js/data/projects.js` 的 `window.COACH.projects` 方括號內加入一組物件，參照檔案中的欄位範例填寫。多組物件之間以半形逗號分隔。
4. `media` 內的照片與影片可以交錯排列。移動整個物件就能改變順序。封面不另計入數量，若要在相簿內看見封面，請也加入媒體清單。
5. 影片建議使用 H.264 編碼 MP4，搭配 AAC 音訊。使用 `poster` 指定預覽圖，必要時透過 `subtitles` 加入繁中 WebVTT 字幕。原生播放控制列與音量控制會依裝置有所差異。
6. 確認素材與簡介都可公開，再將 `published` 設為 `true`。若只剩單一媒體，自動隱藏左右按鈕。

**公開檔案提醒**　隱藏卡片無法保護已上傳的檔案。請勿將未公開的證照、可辨識的原始學員資料、同意書或私人備註提交到公開儲存庫。示意圖與測試片本身不含真人，也沒有任何學員成效聲明。

## 部署至 GitHub Pages

1. 將 ZIP 解壓縮，將包含 `index.html`、`.nojekyll`、`css/`、`js/` 和 `assets/` 的整份內容放在儲存庫根目錄。不要只上傳 ZIP 或多包一層目錄。
2. 在儲存庫的 Settings → Pages 將 Source 設為 Deploy from a branch，選擇實際的發布分支與 `/(root)`，儲存後等候部署。
3. 開啟 GitHub 顯示的網址，確認圖片、按鈕與影片正常。相對路徑支援專案網址的子目錄。若日後影片增加，可直接將素材路徑改成提供正確 MIME 類型與範圍請求支援的外部 HTTPS 影音網址。
4. 使用自訂網域時，建議先驗證網域，在 GitHub Pages 設定 Custom domain，再依 DNS 供應商和 GitHub 指引設定紀錄。HTTPS 生效後更新下方 SEO 資料。

請參閱 [GitHub Pages 發布來源](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)與[網域設定](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)。GitHub Pages 對站點大小及用途有限制。若主要用途為經營線上業務或促成交易，應選擇允許該用途的靜態主機，詳見 [GitHub Pages 使用限制](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)。

## 正式網址與搜尋設定

尚未指定網域，沒有寫入臆測網址。先確認要長期使用的完整 HTTPS 首頁網址，結尾保留斜線。可先採用 GitHub Pages 提供的完整網址，之後換網域時再同步更新。

1. 在 `index.html` 的 `head` 裡加入以下三行。將所有「完整首頁網址」換成同一個實際網址，若網址有子目錄，請保留子目錄。

```html
<link rel="canonical" href="完整首頁網址">
<meta property="og:url" content="完整首頁網址">
<meta property="og:image" content="完整首頁網址assets/profile/share.jpg">
```

2. `sitemap.xml` 是預留檔。把 `urlset` 內的註解換成下面一行，填好網址再提交。單頁網站只列首頁。

```xml
<url><loc>完整首頁網址</loc></url>
```

3. 若能管理主機根目錄的 `robots.txt`，可在其中加上 `Sitemap: 完整首頁網址sitemap.xml`。若 GitHub Pages 位於專案子路徑，該目錄的 robots 檔案無法取代主機根目錄的設定。可透過 Search Console 直接提交 Sitemap。
4. 在 Google Search Console 以實際網址建立「網址前置字元」資源並依提示完成驗證。自有網域也可使用 DNS 驗證網域資源。驗證成功後提交完成的 Sitemap 並檢查首頁。

參考 [Google 網址與網域資源](https://support.google.com/webmasters/answer/34592?hl=zh-Hant)、[Sitemap 說明](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap?hl=zh-tw) 和 [robots.txt 的有效範圍](https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec)。
