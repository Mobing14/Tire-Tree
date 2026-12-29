# Trie / Prefix Tree Lab

以繁體中文介紹 Trie（前綴樹）的多頁式互動教學網站。網站不採用單頁式長捲動架構，也不包含測驗或問題區塊。

## 四大章節
1. **定義**：Trie、Root、Node、Edge、Prefix、isEndOfWord。
2. **圖形**：互動式 Trie 樹狀圖，可插入、搜尋、前綴搜尋、刪除，並逐步觀察操作路徑。
3. **運算**：Insert、Search、StartsWith、Delete、時間與空間複雜度，以及 C++ 分段教學。
4. **日常使用情境**：搜尋自動完成、文字預測、電子字典、IP 路由、聯絡人搜尋、指令補全。

## 本機開啟
使用 VS Code 開啟資料夾，建議使用 Live Server，開啟 `index.html`。

## GitHub Pages
1. 將整個專案推送至 GitHub Repository。
2. 進入 Settings → Pages。
3. 選擇 Deploy from a branch。
4. Branch 選 main，資料夾選 /(root)，按 Save。

## 結構
```text
Trie-Learning/
├── index.html
├── pages/
│   ├── definition.html
│   ├── visualization.html
│   ├── operations.html
│   └── applications.html
├── css/
│   ├── style.css
│   ├── layout.css
│   └── animation.css
├── js/
│   ├── trie.js
│   ├── visualizer.js
│   ├── main.js
│   ├── code-teacher.js
│   └── navigation.js
├── README.md
└── EDITING_GUIDE.md
```

## 程式碼維護與外觀修改

本版已將 HTML、CSS、JavaScript 依用途分段並加上繁體中文註解。
詳細的字體、配色、大小、按鈕、樹狀圖及功能修改位置，請參閱 [EDITING_GUIDE.md](EDITING_GUIDE.md)。
