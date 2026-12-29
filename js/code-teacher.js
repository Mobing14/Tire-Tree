/*
 * C++ 分段教學控制（pages/operations.html）。
 * 修改教材文字請找 codeSamples：title 為標題、code 為 C++ 文字、explain 為解說。
 * C++ 字體與配色在 css/style.css 的 .code-body pre；本檔的 C++ 範例只是顯示文字，不會編譯執行。
 */

// 01 教材資料：各操作的分段程式碼與說明。
const codeSamples = {

    // Node：節點結構及初始化。
    node: {
        title: "節點 Node",
        parts: [{
            code: `struct TrieNode {
    TrieNode* children[26];
    bool isEndOfWord;

    TrieNode() {
        isEndOfWord = false;
        for (int i = 0; i < 26; i++)
            children[i] = nullptr;
    }
};`,
            explain: "每個節點包含 26 個子節點指標與一個單字結尾旗標。建構時將所有指標初始化為 nullptr。"
        }]
    },

    // Insert：插入單字，含兩段教學。
    insert: {
        title: "Insert：插入單字",
        parts: [{
            code: `void insert(string word) {
    TrieNode* cur = root;
    for (char ch : word) {
        int index = ch - 'a';
        if (cur->children[index] == nullptr)
            cur->children[index] = new TrieNode();
        cur = cur->children[index];
    }
    cur->isEndOfWord = true;
}`,
            explain: "cur 從 root 出發，逐字元取得索引。不存在的子節點就建立，存在則沿用，最後標記單字結尾。"
        }, {
            code: `int index = ch - 'a';
if (cur->children[index] == nullptr)
    cur->children[index] = new TrieNode();
cur = cur->children[index];`,
            explain: "字元 a 對應索引 0、b 對應 1，以此類推。這讓陣列可以快速找到指定字元的子節點。"
        }]
    },

    // Search：搜尋完整單字。
    search: {
        title: "Search：搜尋完整單字",
        parts: [{
            code: `bool search(string word) {
    TrieNode* cur = root;
    for (char ch : word) {
        int index = ch - 'a';
        if (cur->children[index] == nullptr)
            return false;
        cur = cur->children[index];
    }
    return cur->isEndOfWord;
}`,
            explain: "若中途遇到 nullptr，路徑不存在。走完整個字串後，還必須確認 isEndOfWord 為 true。"
        }]
    },

    // StartsWith：前綴搜尋。
    prefix: {
        title: "StartsWith：前綴搜尋",
        parts: [{
            code: `bool startsWith(string prefix) {
    TrieNode* cur = root;
    for (char ch : prefix) {
        int index = ch - 'a';
        if (cur->children[index] == nullptr)
            return false;
        cur = cur->children[index];
    }
    return true;
}`,
            explain: "前綴搜尋只需確認整段路徑存在，不必檢查最後節點是否為完整單字。"
        }]
    },

    // Delete：遞迴刪除，含兩段教學。
    delete: {
        title: "Delete：刪除單字",
        parts: [{
            code: `bool erase(TrieNode* node,
            const string& word, int depth) {
    if (node == nullptr) return false;
    if (depth == word.size()) {
        if (!node->isEndOfWord) return false;
        node->isEndOfWord = false;
        return nodeHasNoChildren(node);
    }`,
            explain: "遞迴走到單字末端，先確認它是完整單字，再取消結尾標記。"
        }, {
            code: `int index = word[depth] - 'a';
bool shouldDeleteChild = erase(
    node->children[index], word, depth + 1);
if (shouldDeleteChild) {
    delete node->children[index];
    node->children[index] = nullptr;
}
return !node->isEndOfWord &&
       nodeHasNoChildren(node);`,
            explain: "回到上一層時，只有子節點已無用途才釋放記憶體。若節點仍是其他單字結尾，或還有子節點，就必須保留。"
        }]
    }

};

// 02 目前選取的教材及分段索引（從 0 開始）。
let activeCode = "node", codePart = 0;

const $ = id => document.getElementById(id);

// 03 將教材內容、分段計數、按鈕狀態更新至 HTML。
function renderCode() {
    const item = codeSamples[activeCode], part = item.parts[codePart];
    $("codeTitle").textContent = item.title;
    $("codeExplanation").textContent = part.explain;
    $("codeDisplay").textContent = part.code;
    $("codeStepLabel").textContent = `${codePart + 1} / ${item.parts.length}`;
    $("codePrev").disabled = codePart === 0;
    $("codeNext").disabled = codePart === item.parts.length - 1;
    document.querySelectorAll(".code-tab").forEach(b => b.classList.toggle("active", b.dataset.code === activeCode));
}

// 04 切換教材頁籤，並回到第一段。
document.querySelectorAll(".code-tab").forEach(b => b.onclick = () => {
    activeCode = b.dataset.code;
    codePart = 0;
    renderCode();
});

// 05 上一段。
$("codePrev").onclick = () => {
    if (codePart > 0) {
        codePart--;
        renderCode();
    }
};

// 06 下一段。
$("codeNext").onclick = () => {
    if (codePart < codeSamples[activeCode].parts.length - 1) {
        codePart++;
        renderCode();
    }
};

// 07 首次載入時顯示 Node 教材。
renderCode();
