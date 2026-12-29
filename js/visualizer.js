/*
 * 互動 Trie SVG 繪圖。
 * 節點文字大小、一般／結尾／操作中節點的配色在 css/style.css 的 .viz-node 系列。
 * 本檔可修改節點半徑、樹的間距、連線端點及結尾小圓點的固定色碼。
 */

// 01 取得 Trie 快照並準備繪圖容器。
function renderTrie(trie, activeIds = []) {
    const canvas = document.getElementById("trieCanvas"), { nodes, edges } = trie.snapshot();
    // 空樹時顯示提示文字。
    if (nodes.length === 1) {
        canvas.innerHTML = '<p class="canvas-placeholder">目前是空 Trie，請插入一個單字。</p>';
        return;
    }
    // 02 按深度分層，計算每層的節點清單。
    const levels = Math.max(...nodes.map(n => n.depth)) + 1;
    const byLevel = Array.from({
        length: levels
    }, (_, d) => nodes.filter(n => n.depth === d));
    // 畫布尺寸：520 為最小寬度；82 為每節點預留的水平空間；78 為高度計算的層距。
    const width = Math.max(520, ...byLevel.map(a => a.length * 82 + 50)), height = levels * 78 + 35;
    // 03 計算每個節點的位置；下方 y = 35 + d * 76，76 為實際垂直層距。
    const pos = new Map();
    byLevel.forEach((arr, d) => {
        const gap = width / (arr.length + 1);
        arr.forEach((n, i) => pos.set(n.id, {
            x: gap * (i + 1),
            y: 35 + d * 76
        }));
    });
    // 04 建立 SVG 容器，viewBox 決定內部座標範圍。
    let svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="目前 Trie 樹狀結構">`;
    // 05 繪製連線：端點的 ±17 用於避開節點圓心，修改半徑時請一起檢查。
    edges.forEach(e => {
        const a = pos.get(e.from), b = pos.get(e.to);
        svg += `<path class="tree-edge ${activeIds.includes(e.to) ? "active" : ""}" d="M${a.x} ${a.y + 17} L${b.x} ${b.y - 17}"/>`;
    });
    // 06 繪製節點與文字：root、terminal、active 對應 CSS 狀態。
    nodes.forEach(n => {
        const p = pos.get(n.id), active = activeIds.includes(n.id);
        // r：根節點半徑 18、一般節點 17；結尾小圓點半徑 4、偏移 13，fill 與 stroke 為小圓點的 SVG 屬性。
        svg += `<g class="viz-node ${n.depth === 0 ? "root" : ""} ${n.isEnd ? "terminal" : ""} ${active ? "active" : ""}"><circle cx="${p.x}" cy="${p.y}" r="${n.depth === 0 ? 18 : 17}"/><text x="${p.x}" y="${p.y + 1}">${n.depth === 0 ? "ROOT" : n.char}</text>${n.isEnd ? `<circle cx="${p.x + 13}" cy="${p.y - 13}" r="4" fill="#426c58" stroke="white"/>` : ""}</g>`;
    });
    // 07 將完整 SVG 寫入畫面。
    svg += "</svg>";
    canvas.innerHTML = svg;
}
