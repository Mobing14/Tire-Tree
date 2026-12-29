/*
 * Trie 核心資料結構與演算法（不負責畫面樣式）。
 * 外觀請修改 css/style.css；操作提示文字可在本檔的 message 欄位調整。
 * 各方法回傳 steps，供 main.js 顯示逐步操作說明。
 */

// 01 節點資料結構：每個節點代表一個字元。
class TrieNode {
    constructor(char = "") {
        // 節點字元、子節點 Map、完整單字旗標及唯一識別碼。
        this.char = char;
        this.children = new Map();
        this.isEnd = false;
        this.id = TrieNode.nextId++;
    }
}
// 節點 ID 從 1 開始遞增。
TrieNode.nextId = 1;

// 02 Trie 本體：根節點與各項操作。
class Trie {
    // 建立根節點 ROOT。
    constructor() {
        this.root = new TrieNode("ROOT");
    }
    // 03 Insert：逐字建立或沿用節點，最後標記完整單字。
    insert(word) {
        let node = this.root;
        const path = [node], steps = [];
        for (const ch of word) {
            if (!node.children.has(ch)) {
                node.children.set(ch, new TrieNode(ch));
                steps.push({
                    message: `不存在節點「${ch}」，建立新節點。`,
                    nodeId: node.children.get(ch).id,
                    char: ch
                });
            } else steps.push({
                message: `找到既有節點「${ch}」，沿用共享路徑。`,
                nodeId: node.children.get(ch).id,
                char: ch
            });
            node = node.children.get(ch);
            path.push(node);
        }
        // 保留原本是否存在的狀態，再設定結尾旗標。
        const existed = node.isEnd;
        node.isEnd = true;
        steps.push({
            message: existed ? `「${word}」原本就是完整單字。` : `抵達最後字元，將「${word}」標記為完整單字。`,
            nodeId: node.id,
            terminal: true
        });
        return {
            steps,
            path: path.map(n => n.id),
            message: existed ? `${word} 已存在。` : `已插入 ${word}。`
        };
    }

    // 04 共用路徑走訪：搜尋、前綴搜尋及刪除皆使用此方法。
    walk(word) {
        let node = this.root;
        const path = [node], steps = [];
        for (const ch of word) {
            if (!node.children.has(ch)) {
                steps.push({
                    message: `找不到「${ch}」的子節點，搜尋停止。`,
                    nodeId: null,
                    char: ch
                });
                return {
                    found: false,
                    path: path.map(n => n.id),
                    steps
                };
            }
            node = node.children.get(ch);
            path.push(node);
            steps.push({
                message: `找到「${ch}」，沿著 Trie 路徑繼續。`,
                nodeId: node.id,
                char: ch
            });
        }
        return {
            found: true,
            node,
            path,
            steps
        };
    }

    // 05 Search：路徑存在且最後節點是完整單字，才算搜尋成功。
    search(word) {
        const r = this.walk(word);
        if (!r.found)
            return {
                ...r,
                success: false,
                message: `找不到完整單字 ${word}。`
            };
        const ok = r.node.isEnd;
        r.steps.push({
            message: ok ? `${word} 的結尾標記為 true，找到完整單字。` : `路徑存在，但 ${word} 不是完整單字（isEndOfWord = false）。`,
            nodeId: r.node.id,
            terminal: true
        });
        return {
            ...r,
            success: ok,
            message: ok ? `找到完整單字 ${word}。` : `${word} 只是前綴，不是完整單字。`
        };
    }

    // 06 StartsWith：只確認前綴路徑是否存在。
    startsWith(prefix) {
        const r = this.walk(prefix);
        if (!r.found)
            return {
                ...r,
                success: false,
                message: `不存在以 ${prefix} 開頭的單字。`
            };
        r.steps.push({
            message: `前綴 ${prefix} 的路徑存在，不需要檢查單字結尾。`,
            nodeId: r.node.id
        });
        return {
            ...r,
            success: true,
            message: `存在以 ${prefix} 開頭的單字。`
        };
    }

    // 07 Delete：先取消結尾旗標，再由下往上移除不再使用的節點。
    delete(word) {
        const r = this.walk(word);
        if (!r.found || !r.node.isEnd)
            return {
                ...r,
                success: false,
                message: `找不到完整單字 ${word}，無法刪除。`,
                steps: r.steps
            };
        r.node.isEnd = false;
        r.steps.push({
            message: `取消 ${word} 最後節點的單字結尾標記。`,
            nodeId: r.node.id
        });
        let node = r.node;
        for (let i = word.length - 1; i >= 0; i--) {
            // 仍為其他單字結尾或仍有子節點時，保留共用路徑。
            if (node.isEnd || node.children.size > 0) {
                r.steps.push({
                    message: `節點「${node.char}」仍被其他單字使用，停止向上刪除。`,
                    nodeId: node.id
                });
                break;
            }
            // 原有保留變數（目前未使用）；實際由 _findParent 尋找父節點。
            const parentPath = r.pathNodes || null;
            const parent = this._findParent(this.root, node);
            if (!parent)
                break;
            parent.children.delete(node.char);
            r.steps.push({
                message: `節點「${node.char}」已無用途，安全移除。`,
                nodeId: node.id,
                removed: true
            });
            node = parent;
        }
        return {
            ...r,
            success: true,
            message: `已刪除 ${word}，其他單字共用的路徑會保留。`
        };
    }

    // 08 遞迴尋找指定節點的父節點。
    _findParent(root, target) {
        for (const child of root.children.values()) {
            if (child === target)
                return root;
            const p = this._findParent(child, target);
            if (p)
                return p;
        }
        return null;
    }

    // 09 走訪所有完整單字，供畫面統計數量。
    words() {
        const out = [];
        const visit = (n, p) => {
            if (n.isEnd)
                out.push(p);
            for (const [ch, c] of n.children) visit(c, p + ch);
        };
        visit(this.root, "");
        return out;
    }

    // 10 將樹轉成節點與連線清單，供 SVG 繪圖使用。
    snapshot() {
        const nodes = [], edges = [];
        const visit = (node, parentId, depth, label) => {
            nodes.push({
                id: node.id,
                char: node.char,
                isEnd: node.isEnd,
                depth,
                label
            });
            if (parentId !== null)
                edges.push({
                    from: parentId,
                    to: node.id
                });
            for (const [ch, child] of node.children) visit(child, node.id, depth + 1, label + ch);
        };
        visit(this.root, null, 0, "");
        return {
            nodes,
            edges
        };
    }
}
