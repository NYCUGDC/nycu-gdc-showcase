# 2026 冬季展

網址是 `/2026-winter/`，少打最後的斜線會自動轉過去。沒有建置步驟，改檔案就好。

夏季展的頁面、`/api/views`、`VIEWS_KV` 和作品代號都沒有動，只有首頁多了一個通往冬季展的連結。

## 加作品、改內容

1. 圖片放進 `public/2026-winter/images/works/`。主視覺用 16:9，寬 1600 px 左右就夠，存成 WebP 或 JPG；角色圖用去背的 PNG 或 WebP。
2. 海報（可以不放）存成 WebP，放進 `public/2026-winter/images/posters/`，在作品裡加一行 `poster: 'images/posters/檔名.webp'`，視窗就會多一個「看海報」按鈕。寬 1360 px 左右，手機上放大後小字才看得清楚。放之前先看一下有沒有學號或聯絡方式。
3. 改 `public/2026-winter/data.js`，每個欄位的說明寫在檔案最上面。只有 `name` 必填，沒有的欄位整行刪掉。

角色建模組的作品直接加在 `exhibits` 最後面，`course` 填 `'character'`，去背圖加上 `cutout: true`。不屬於任何課程的學生團隊作品，`course` 填 `'team'`。加幾件都可以，版面會自己重排。

`upcoming: ['character']` 會讓還沒有作品的課程先出現一片點不開的碎片，寫「之後加入」。加進第一件角色建模作品後它會自動消失；最後決定不放的話，把這行刪掉。

草坡只算真的有的作品：全部看完就全部修好。

作品的 `id` 會用在網址（`#uia`）和瀏覽次數，公開之後就不要再改，不然次數會從頭算。Worker 會自己讀 `data.js` 裡的 `id`，換作品時不用改程式。

預告片填 YouTube 網址時，會直接在視窗裡播；Google Drive 等其他網址會開新分頁。影片檔不要放進這個專案，Workers 的單一檔案上限是 25 MB。

## 在自己電腦上看

```bash
wrangler dev
```

打開 `http://localhost:8787/2026-winter/`。第一次打開會播開場，之後要用右上角的「重播開場」。網址加 `?nointro` 可以直接跳過。

## 部署

```bash
npm install -g wrangler@latest
wrangler login     # 要用現在放著 nycu-gdc-showcase 的那個 Cloudflare 帳號
wrangler deploy
```

冬季展多了一個叫 `WINTER_VIEWS` 的儲存空間（SQLite Durable Object，免費方案能用）。`wrangler deploy` 會照 `wrangler.toml` 自動建立，**不用**另外開 KV，也不用去後台設定。

部署完看這四個地方：

- `/`：夏季首頁還在，多了「2026 Winter · 冬季展」
- `/api/views`：夏季的次數跟部署前一樣
- `/2026-winter`：會轉到 `/2026-winter/`，看得到狐狸
- `/2026-winter/api/views`：剛開始是 `{}`，點開一件作品後會變

第一次部署之後有兩件事要知道：

- Cloudflare 不能把 Worker 退回建立 `WINTER_VIEWS` 之前的版本。
- 要把冬季展拿下來時，刪掉 `public/2026-winter/` 和首頁的連結就好。`worker/src/winter.js` 和 `wrangler.toml` 的設定要留著，不然下次部署會失敗。

## 瀏覽次數和花

點開一件作品算一次，同一個分頁裡重複點只算一次。只存作品代號和次數，沒有任何訪客資料，所以擋不住有心人灌水。

草坡上的花就是這些次數：每件作品一種顏色，可以在 `data.js` 用 `flower` 換。網頁每 30 秒重新拿一次數字，所以活動當天把頁面開在大螢幕上，會看到花慢慢變多。

電腦上最多畫 240 朵，手機 110 朵。超過之後會按比例縮，有人看過的作品至少留一朵。

訪客自己看過哪幾件只記在他的瀏覽器裡，用來決定哪幾塊草坡修好了，頁尾附近的按鈕可以重來。

拿不到次數的時候（例如額度用完），網頁只會畫訪客自己種的花，其他功能照常。

## 檔案

| 檔案 | 用途 |
| --- | --- |
| `public/2026-winter/data.js` | 全部內容 |
| `showcase.js`、`showcase.css` | 版面、碎片、作品視窗 |
| `world.js` | 3D 場景、開場運鏡、花、狐狸的動作。壞掉或載不到時會改用 `images/world-*.webp` |
| `models.js` | 狐狸的骨架，和色帶上的程式碼 |
| `poster-models.js` | 海報 Blender 檔轉出來的模型，不要手改 |
| `motifs/` | 每門課的線框圖案，用同樣檔名換掉就好 |
| `vendor/three.module.min.js` | three.js 0.170（MIT） |
| `worker/src/winter.js` | 瀏覽次數 |
