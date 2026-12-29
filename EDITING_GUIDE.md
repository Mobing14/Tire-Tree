# Trie Learning｜程式碼修改指南

本版以程式碼排版、分段、繁體中文註解為主。原本的頁面內容、CSS 規則順序、顏色、字體、尺寸及 Trie 運算邏輯均保留。共用手機導覽程式從五個 HTML 頁尾集中至 `js/navigation.js`，不需額外套件。

## 1. 在 VS Code 開啟與修改

1. 解壓縮 ZIP，使用 VS Code 的「檔案 → 開啟資料夾」選擇 `Trie-Learning`。
2. 開啟 `index.html`，使用 Live Server 的 Open with Live Server 預覽；也可直接用瀏覽器開啟 HTML。
3. 修改外觀時優先開啟 `css/style.css`，按 `Ctrl + F` 搜尋下方表格中的選擇器或中文區塊名稱。
4. 按 `Ctrl + S` 儲存，重新整理網頁。若手機版和桌面版不同，另檢查 `css/layout.css` 及 `style.css` 最後的手機覆寫規則。
5. `Ctrl + Shift + F` 可搜尋整個專案，找出固定色碼、文字或 HTML class 的其他使用位置。

## 2. 最常修改的外觀位置

除另有標示，下表皆在 `css/style.css`。數值是原始專案目前使用的值，並非建議更改值。

| 想修改的項目 | 搜尋位置 | 修改參數／目前值 |
|---|---|---|
| 全站背景 | `:root` | `--paper: #f5f4ef` |
| 主要文字色 | `:root` | `--ink: #202522` |
| 次要文字色 | `:root` | `--muted: #777d76` |
| 深綠強調色 | `:root` | `--green-dark: #426c58` |
| 橘色強調色 | `:root` | `--orange: #e7a36e` |
| 內文字型 | `:root` | `--sans: "Noto Sans TC",sans-serif` |
| 標題字型 | `:root` | `--display: "Space Grotesk","Noto Sans TC",sans-serif` |
| 程式碼字型 | `:root` | `--mono: "DM Mono",monospace` |
| 導覽列高度／背景 | `.site-header` | `height: 76px`、`background` |
| 導覽列文字 | `.main-nav` | `font-size: 12px`、`color: #5e665f` |
| 首頁大標題 | `h1` | `font: 700 clamp(65px,9vw,116px)/.9 var(--display)` |
| 首頁中文副標 | `.hero-lead` | `font-size: 20px` |
| 首頁介紹與章節摘要 | `.hero-description,.section-summary` | `font-size: 14px`、`color: var(--muted)` |
| 內頁主標題 | `.page-hero h1` | `font-size: clamp(42px,6vw,72px)` |
| 章節大標題 | `.section-heading h2,.complexity-grid h2,.quiz-layout h2` | `font: 600 clamp(38px,5vw,62px)/1.12 var(--display)` |
| 按鈕文字及大小 | `.button` | `font: 500 11px var(--mono)`、`padding: 12px 17px` |
| 深色按鈕 | `.button-dark` | `background: var(--dark)`、`color: #fff` |
| 內容區上下留白 | `.content-section` | `padding-top: 115px`、`padding-bottom: 115px` |
| 內容最大寬度 | `.section-shell` | `width: min(1160px,90vw)` |
| 首頁／定義卡片 | `.concept-card` | `background`、`padding: 28px`、`min-height: 250px` |
| 卡片標題／內文 | `.concept-card h3`、`.concept-card p` | `font-size: 19px`／`12px` |
| 互動輸入欄 | `.input-line input` | `font: 20px var(--mono)` |
| 互動樹狀圖大小 | `.trie-canvas`、`.trie-canvas svg` | `min-height: 270px`、SVG `min-width: 480px`、`max-width: 850px` |
| 一般節點 | `.viz-node circle` | `fill: #fff`、`stroke: #9bb09e` |
| 節點文字 | `.viz-node text` | `font: 12px var(--mono)`、`fill: #34483b` |
| 完整單字節點 | `.viz-node.terminal circle` | `fill: #d5e8d8`、`stroke: #426c58` |
| 操作中節點 | `.viz-node.active circle` | `fill: #e8ad7c`、`stroke: #b97949` |
| 根節點 | `.viz-node.root circle`、`.viz-node.root text` | `fill`、文字 `font-size: 9px` |
| 樹狀圖圖例 | `.legend-dot`、`.legend-terminal`、`.legend-active` | `background`、`border-color`；更改節點顏色時建議同步 |
| 操作步驟文字 | `.step-console p` | `font-size: 12px` |
| 操作結果文字 | `.lab-status` | `font-size: 11px`、`color: #55705c` |
| 運算章節標題／內文 | `.operation-item h3`、`.operation-item p` | `font: 600 21px var(--display)`／`font-size: 12px` |
| C++ 程式碼 | `.code-body pre` | `font: 12px/1.8 var(--mono)`、`color: #dce7dc` |
| C++ 解說 | `.code-explain h3`、`.code-explain p` | `font-size: 19px`／`12px` |
| 日常使用情境卡片 | `.application-card h3`、`.application-card p` | `font-size: 17px`／`12px` |
| 頁尾 | `.site-footer` | `background: #202925`、`color: #f5f4ef` |

### 範例 A：調整章節摘要字體

找到原本的規則，修改 `font-size` 即可。例如將 14px 改為 18px：

```css
.hero-description,.section-summary {
    color: var(--muted);
    font-size: 18px; /* 原本 14px */
    max-width: 480px;
}
```

### 範例 B：調整按鈕文字大小

`.button` 使用 `font` 簡寫，`500` 是字重，`11px` 是字體大小，`var(--mono)` 是字型。只想修改大小時，可把 11px 改成 14px，其他設定不變。`padding: 12px 17px` 分別代表上下及左右內距。

### 範例 C：修改節點顏色

SVG 圓形及文字使用 `fill` 設定填色，`stroke` 設定外框或連線顏色，並非一般 HTML 的 `color`。例如將一般節點的 `fill` 改成 `#eaf2ff`。同時檢查 `.legend-dot` 的圖例背景，以及 terminal、active、root 狀態是否需要同步。

### 常用 CSS 屬性

| 屬性 | 意義 |
|---|---|
| `font-size` | 字體大小 |
| `font-weight` | 字重／粗細 |
| `font-family` | 字型 |
| `font` | 字型簡寫，可包含字重、大小、行高及字型 |
| `color` | 文字顏色 |
| `background` | 背景 |
| `width` / `height` | 寬度／高度 |
| `margin` / `padding` | 外距／內距 |
| `gap` | 項目間距 |
| `border` / `border-radius` | 邊框／圓角 |
| `line-height` / `letter-spacing` | 行高／字距 |
| `clamp(最小值, 中間值, 最大值)` | 依視窗大小自動調整並限制範圍 |

注意：原版有些元件使用固定色碼，而非 `:root` 的主題變數，因此修改變數不一定能改到所有區塊。Google Fonts 的載入連結在每個 HTML 的 `<head>`；更換為未載入的網路字型時需同步調整，或使用電腦已安裝的字型。

## 3. style.css 的 22 個區塊

01 全站主題變數；02 全站基本設定；03 閱讀進度條與頂端導覽列；04 共用容器、首頁主視覺與標題；05 共用按鈕與文字連結；06 首頁資訊列、靜態 Trie 示意圖與圖說；07 首頁介紹橫條；08 共用內容區、章節標題、定義與首頁卡片；09 補充說明框；10 互動實驗室；11 即時 Trie 圖形；12 逐步操作控制台；13 運算章節；14 時間與空間複雜度表格；15 比較表；16 C++ 程式碼教學；17 日常使用情境卡片；18 原有測驗樣式（目前頁面未使用）；19 共用頁尾；20 空樹提示；21 內頁標題、下一章按鈕與首頁章節卡片；22 手機版內頁標題覆寫。

## 4. 修改文字內容與功能

| 想修改的內容 | 檔案與位置 |
|---|---|
| 首頁標題、介紹、章節卡片 | `index.html` 的 `.hero-copy`、`.chapter-grid` |
| 定義教學文字 | `pages/definition.html` |
| 互動圖形頁標題、按鈕、初始輸入 | `pages/visualization.html` |
| 運算原理與複雜度表格 | `pages/operations.html` |
| 日常使用情境文字 | `pages/applications.html` |
| C++ 範例、解說、分段 | `js/code-teacher.js` → `codeSamples` 的 `title`、`code`、`explain` |
| 初始單字清單 | `js/main.js` → 初始化及 resetBtn 兩處（另同步 HTML 的範例與提示文字） |
| 逐步播放速度 | `js/main.js` → `playSteps` 事件內的 `850` 毫秒 |
| 輸入字數限制 | `js/main.js` → `runOperation` 的正規表示式 `{1,18}`，同步 HTML `maxlength` 與提示 |
| Trie 運算與操作訊息 | `js/trie.js` → `insert`、`search`、`startsWith`、`delete` 等方法 |
| 手機選單展開／收合 | `js/navigation.js` |
| 手機與平板版面 | `css/layout.css` → 900px、680px 兩個斷點；內頁標題另在 `style.css` 最後 |
| 節點出現、連線、光暈動畫 | `css/animation.css` |

## 5. 修改樹狀圖的幾何大小

首頁靜態示意圖與互動圖是兩套不同的 SVG。

- 首頁：`index.html` 的 `.hero-art` 內，`circle` 的 `r` 是圓半徑，`cx`、`cy` 是圓心座標；`text` 的 `x`、`y` 是文字位置；`path` 的 `d` 是連線路徑。配色使用 `.tree-node` 系列。
- 互動圖：`js/visualizer.js` 的 `renderTrie()`，根節點半徑 18、一般節點半徑 17；完整單字小圓點半徑 4，偏移量 13，填色 `#426c58`、外框 `white`。水平空間參數 82，垂直層距參數 76；畫布高度計算另使用 78。調整半徑時同步檢查連線端點偏移量 17、節點間距及小圓點位置。配色使用 `.viz-node` 系列。

## 6. 修改時應保留的連動關係

- HTML 的 `id` 是 JavaScript 取得元件的依據，不要單獨改名；`class` 對應 CSS 樣式。
- `data-word` 是快速範例按鈕的實際輸入值；`data-code` 對應 `codeSamples` 的鍵值。
- 互動圖形頁的載入順序應保留：`navigation.js` → `trie.js` → `visualizer.js` → `main.js`。
- C++ 範例是教學用字串，不是可直接編譯的完整 C++ 專案。
- 本版未新增測驗或其他功能；原有未使用的樣式與原有邏輯皆保留。
- 原版首頁頁尾的品牌連結使用 `../index.html`，在某些部署路徑可能連到專案外。本次未修改連結行為；若要讓首頁頁尾品牌回到同一個首頁，可在 `index.html` 的 `.site-footer` 中將該連結改為 `index.html`（內頁仍使用 `../index.html`）。
