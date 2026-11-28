# occu.health健康生活地圖 v1

簡單找健康，生活更健康　Find health. Live well.

**版本：v1.0.0 - 2026/11/28（初版）**　｜　設計：Gwen（occu.patient）　｜　© 2026 Gwen（occu.patient）All rights reserved.

---

## 檔案清單

| 檔案 | 用途 |
|---|---|
| `index.html` | 網站本體（已壓縮與混淆，防止直接抄襲） |
| `config.js` | 網站設定檔（瀏覽人次網址、雲端同步 ID），**可直接在 GitHub 上編輯** |
| `custom.css` | 自訂樣式（字級、輸入框大小、顏色等），**可直接在 GitHub 上編輯** |
| `apps-script/Code.gs` | 瀏覽人次計數器程式（貼到 Google Apps Script 用，網站本身不會讀取） |
| `privacy.html` | 隱私權政策（Google 雲端同步設定時必填） |
| `terms.html` | 使用條款、免責聲明與著作權禁止事項 |
| `LICENSE` | 著作權聲明（All rights reserved，非開放原始碼） |
| `manifest.webmanifest` | 加到手機主畫面的 App 設定（名稱、圖示、顏色） |
| `sw.js` | 離線快取，沒網路時也能打開 |
| `icons/` | App 圖示與網站小圖示 |
| `images/` | 設計者大頭貼（OCCU.PATIENT 標誌） |
| `og-image.png` | 分享到 LINE／Facebook／Threads 的預覽圖 |
| `robots.txt`、`sitemap.xml` | 讓 Google 等搜尋引擎找得到網站 |
| `404.html` | 網址打錯時自動回首頁 |
| `.nojekyll` | 讓 GitHub 直接發布檔案（隱藏檔，請一起上傳） |


## 著作權保護說明（請先讀）

- 這個上傳包裡的 `index.html` 已經**壓縮並混淆**：函式名稱、文字內容都轉成難以閱讀的形式，別人很難直接複製修改。
- 混淆能大幅提高抄襲難度，但**無法百分之百防止**：網頁程式一定要傳到瀏覽器執行，有心人仍可能花時間還原。真正的保障是著作權法，所以我們同時加上了：
  - 網頁原始碼最上方與程式碼開頭的版權聲明
  - 頁尾「© 2026 Gwen（occu.patient）版權所有」
  - `LICENSE` 著作權聲明（明確標示非開放原始碼）
  - `terms.html` 第七條「智慧財產權與禁止事項」
- **另外附的「原始碼備份」壓縮檔請自己保存，不要上傳到 GitHub**。之後要修改網站，請把原始碼備份交給 Claude，改完再重新產生混淆版。
- 免費 GitHub 帳號的 Pages 必須用 Public repo，任何人都能看到上傳的檔案（也就是混淆後的版本）。若想連 repo 都不公開，可升級 GitHub Pro 使用 Private repo 搭配 Pages，或改用自訂網域。
- 若發現網站被抄襲，可保存證據（截圖、網址、日期）後，向對方或平台（例如 GitHub 的 DMCA 檢舉）提出移除要求；必要時請諮詢律師。

---

## 一、上傳到 GitHub（約 10 分鐘）

1. 登入 <https://github.com>，右上角 **＋ → New repository**。
2. Repository name 填 **`occu.health`**，選 **Public**，按 **Create repository**。
3. 點 **uploading an existing file**。
4. 把這個資料夾**裡面的所有檔案與 `icons`、`images` 資料夾**拖進去（不要拖外層資料夾本身，也不要上傳原始碼備份）。
   - Mac 看不到 `.nojekyll`：在 Finder 按 `Command + Shift + .` 顯示隱藏檔。
5. 按 **Commit changes**。

## 二、開啟 GitHub Pages

1. repo 上方 **Settings → 左側 Pages**。
2. **Source** 選 **Deploy from a branch**；**Branch** 選 **main**、**/(root)** → **Save**。
3. 等 1–3 分鐘，頁面上方會出現網址：`https://你的帳號.github.io/occu.health/`

## 三、把 `USERNAME` 換成你的 GitHub 帳號（必做）

在 GitHub 上點開檔案 → 右上角鉛筆（Edit）→ `Ctrl/Command + F` 搜尋 `USERNAME` → 替換 → **Commit changes**。

| 檔案 | 出現次數 |
|---|---|
| `index.html` | 2（分享預覽網址與圖片） |
| `robots.txt` | 1 |
| `sitemap.xml` | 3 |

> 分享預覽檢查：把網址貼到 <https://developers.facebook.com/tools/debug/> 按「再次抓取」。

## 四、隱私與法務相關設定

- **隱私權政策**：`privacy.html` 已說明「預設只存本機、選用 Google 雲端同步存在使用者自己的雲端硬碟、地圖服務會收到中心座標」等事項；網站頁尾與「我的資料」頁都有連結。
- **使用條款與免責聲明**：`terms.html` 已包含非醫療行為聲明、資訊正確性、外部連結與智慧財產權。
- 若之後新增功能或串接其他服務，請同步更新這兩頁的內容與版本日期。
- 本文件為技術設定說明，條款內容如需正式法律審閱，建議諮詢專業人士。

## 五、開啟雲端同步（手機 ⇄ 電腦，選用，約 20 分鐘）

沒設定前，網站會顯示「站長尚未啟用」，使用者仍可使用「裝置轉移碼」與「檔案備份」。

1. 到 <https://console.cloud.google.com/> → **新增專案**，名稱 `occu-health`。
2. **API 和服務 → 程式庫** → 搜尋 **Google Drive API** → **啟用**。
3. **Google Auth Platform**（或「OAuth 同意畫面」）→ **開始**：
   - 應用程式名稱：`occu.health 健康生活地圖`；支援電子郵件：你的信箱
   - 目標對象：**外部**；聯絡資訊：你的信箱
4. **品牌**：
   - 應用程式首頁：`https://你的帳號.github.io/occu.health/`
   - 隱私權政策：`https://你的帳號.github.io/occu.health/privacy.html`
   - 服務條款：`https://你的帳號.github.io/occu.health/terms.html`
   - 已授權網域：`你的帳號.github.io`
5. **資料存取 → 新增或移除範圍** → 手動新增 `https://www.googleapis.com/auth/drive.appdata` → 儲存。
6. **目標對象 → 發布應用程式**（改為「實際運作中」），所有人才能登入。若出現「Google 尚未驗證這個應用程式」，可到「驗證中心」申請品牌驗證。
7. **用戶端 → 建立用戶端** → 類型 **網頁應用程式** → 已授權的 JavaScript 來源填 `https://你的帳號.github.io`（不要加 `/occu.health` 或結尾斜線）→ 複製 **用戶端 ID**。
8. 回 GitHub 編輯 `config.js`，把用戶端 ID 貼進 `GOOGLE_CLIENT_ID: ''` 的引號 → Commit。
9. 測試：電腦與手機各按一次「連結 Google 並同步」，使用同一個 Google 帳號。

## 六、真實瀏覽人次與線上人數：Google Apps Script（選用，約 10 分鐘）

沒設定前，頂端的 👁 瀏覽人次與 ● 線上人數會顯示「—」。設定完成後從 0 開始累計；想歸零重算，到 Apps Script 編輯器選擇 `resetViews` 函式按「執行」即可。

1. 用你的 Google 帳號打開 <https://script.google.com/> → **新專案**，專案名稱改成 `occu-health-counter`。
2. 刪除編輯器裡原本的程式碼，把 `apps-script/Code.gs` 的內容**全部貼上** → 按 💾 儲存。
3. 右上角 **部署 → 新增部署作業**：
   - 齒輪選 **網頁應用程式**
   - 說明：`occu.health 計數器`
   - 執行身分：**我**
   - 誰可以存取：**所有人**
4. 按 **部署** → 依畫面完成 Google 授權（出現「Google 尚未驗證這個應用程式」時，點「進階 → 前往 occu-health-counter」）。
5. 複製「網頁應用程式」網址（長得像 `https://script.google.com/macros/s/AKfy…/exec`）。
6. 先貼到瀏覽器網址列測試，看到 `{"views":0,"online":0}` 就代表成功。
7. 回 GitHub 編輯 `config.js`，把網址貼進 `APPS_SCRIPT_URL: ''` 的引號裡 → **Commit changes**。約 1 分鐘後重新整理網站，數字就會變成真實人次。

小提醒：
- 計算方式：同一個分頁工作階段只算 1 次瀏覽；線上人數＝最近 3 分鐘內有開著網站的人數。
- 想從某個數字開始，或歸零：在 Apps Script 左側「專案設定 → 指令碼屬性」修改 `views` 的值；或在編輯器選擇 `resetViews` 函式按「執行」歸零。
- 之後若修改 `Code.gs`，要到 **部署 → 管理部署作業 → 編輯（鉛筆）→ 版本：新版本 → 部署**，網址不會變。
- Apps Script 免費額度足夠一般職場活動使用；若同時在線人數很多（數百人以上），可能出現暫時無法更新的情形，網站會暫時顯示「—」，不影響其他功能。

## 七、之後更新網站

1. 上傳新版檔案（同名會覆蓋）。**不要覆蓋 `config.js` 和 `custom.css`**（除非新版有說明），這樣你填好的瀏覽人次網址與雲端同步 ID 就會保留；`index.html` 裡的 `USERNAME` 要再替換一次。
2. 編輯 `sw.js` 第 3 行，把 `occu-health-v1.0.0` 改成新版本號（例如 `v1.0.1`），手機才會抓到新版。
3. 下載的檔案名稱會標示版本（例如 `occu.health健康生活地圖 v1.0.1`），方便對照。

## 八、（選用）自訂網域，例如 health.occupatient.org

1. **Settings → Pages → Custom domain** 填 `health.occupatient.org` → Save → 勾選 **Enforce HTTPS**。
2. 網域 DNS 新增：類型 **CNAME**、名稱 `health`、值 `你的帳號.github.io`。
3. 把 `USERNAME` 相關網址、Google 用戶端的 JavaScript 來源與品牌網址改成新網域。

## 九、自己微調樣式：custom.css

`index.html` 已混淆，不適合直接修改；想調整外觀時，改 `custom.css` 就好：

1. 在 GitHub 點開 `custom.css` → 右上角鉛筆（Edit）。
2. 檔案裡有範例（輸入框大小、字級、主色），把範例前後的 `/*` 和 `*/` 刪掉就會生效，也可以自己新增 CSS。
3. 按 **Commit changes**，約 1 分鐘後重新整理網站（手機請關掉分頁重新開啟）。
4. 改壞了也不用擔心：把內容刪掉或還原，網站就會回到預設樣式。

功能或版面的大幅修改，請把原始碼備份交給 Claude 修改後重新產生。

---

## 上線前檢查清單

- [ ] 網址打得開，手機與電腦版面正常、開啟畫面有出現
- [ ] `USERNAME` 已全部替換（index.html、robots.txt、sitemap.xml）
- [ ] 頁尾「隱私權政策」「使用條款」連結可開啟，並顯示版權聲明
- [ ] 原始碼備份已另外保存，**沒有**上傳到 GitHub
- [ ] 手機「加到主畫面」後，圖示與名稱正確
- [ ] 健檢建議、體態計算、健康地圖、打卡、分享卡都能使用
- [ ] （有設定的話）Google 雲端同步在兩台裝置測試成功
- [ ] （有設定的話）頂端瀏覽人次、線上人數顯示真實數字
- [ ] 頁尾版本號顯示 v1.0.0 - 2026/11/28

有問題歡迎來信：occu.patient@gmail.com
