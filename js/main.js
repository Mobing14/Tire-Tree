/*
 * 互動圖形頁面控制（pages/visualization.html）。
 * 負責輸入驗證、按鈕事件、逐步操作、播放速度與狀態文字。
 * 外觀請修改 css/style.css；HTML 的 id 與本檔相互對應。
 */

// 01 初始化 Trie 與預設單字（若修改範例，重設按鈕的清單也要同步）。
const trie = new Trie();
["CAT", "CAR", "CARE", "DOG"].forEach(w => trie.insert(w));

// 02 操作狀態：trace 為步驟清單、traceIndex 為目前步驟、playTimer 為播放計時器。
let trace = [], traceIndex = -1, playTimer = null;
// 以 id 取得 HTML 元件，input 為單字輸入欄。
const $ = id => document.getElementById(id), input = $("wordInput");

// 03 更新底部操作訊息與單字數量。
function setStatus(s) {
    $("labStatus").textContent = s;
    $("wordCount").textContent = `${trie.words().length.toString().padStart(2, "0")} WORDS`;
}

// 04 更新步驟文字、按鈕可用狀態及目前高亮節點。
function showTrace() {
    const step = trace[traceIndex];
    $("stepCounter").textContent = trace.length ? `STEP ${traceIndex + 1} / ${trace.length}` : "READY";
    $("stepDescription").textContent = step ? step.message : "選擇一個操作，逐步觀察字元路徑。";
    $("prevStep").disabled = traceIndex <= 0;
    $("nextStep").disabled = traceIndex >= trace.length - 1;
    $("playSteps").disabled = trace.length < 2 || traceIndex >= trace.length - 1;
    renderTrie(trie, step && step.nodeId ? [step.nodeId] : []);
}

// 05 執行操作：先驗證輸入，再呼叫 Trie 的對應方法。
function runOperation(type) {
    clearInterval(playTimer);
    const word = input.value.trim().toUpperCase();
    // 輸入限制：1–18 個英文字母；修改時同步調整 HTML maxlength 與提示文字。
    if (!/^[A-Z]{1,18}$/.test(word)) {
        setStatus("請輸入 1–18 個英文字母 A–Z。");
        return;
    }
    // 依照按鈕傳入的 type 選擇運算。
    let result;
    if (type === "insert")
        result = trie.insert(word);
    if (type === "search")
        result = trie.search(word);
    if (type === "prefix")
        result = trie.startsWith(word);
    if (type === "delete")
        result = trie.delete(word);
    // 將運算回傳的步驟與訊息交給畫面。
    trace = result.steps || [];
    traceIndex = trace.length ? 0 : -1;
    showTrace();
    setStatus(result.message);
    if (!trace.length)
        renderTrie(trie);
}

// 06 綁定插入、搜尋、前綴搜尋及刪除按鈕。
$("insertBtn").onclick = () => runOperation("insert");
$("searchBtn").onclick = () => runOperation("search");
$("prefixBtn").onclick = () => runOperation("prefix");
$("deleteBtn").onclick = () => runOperation("delete");

// 07 重設樹狀圖，還原預設單字。
$("resetBtn").onclick = () => {
    trie.root = new TrieNode("ROOT");
    ["CAT", "CAR", "CARE", "DOG"].forEach(w => trie.insert(w));
    trace = [];
    traceIndex = -1;
    showTrace();
    setStatus("已重設為 CAT、CAR、CARE、DOG。");
};

// 08 上一步與下一步。
$("prevStep").onclick = () => {
    if (traceIndex > 0) {
        traceIndex--;
        showTrace();
    }
};
$("nextStep").onclick = () => {
    if (traceIndex < trace.length - 1) {
        traceIndex++;
        showTrace();
    }
};

// 09 自動播放：下方 850 為每一步的間隔（毫秒）。
$("playSteps").onclick = () => {
    clearInterval(playTimer);
    playTimer = setInterval(() => {
        if (traceIndex < trace.length - 1) {
            traceIndex++;
            showTrace();
        } else clearInterval(playTimer);
    // 修改此數字可調整速度，例如 500 較快、1500 較慢。
    }, 850);
};

// 10 快速範例按鈕：將 data-word 填入輸入欄。
document.querySelectorAll("[data-word]").forEach(b => b.onclick = () => {
    input.value = b.dataset.word;
});

// 11 按 Enter 時執行插入。
input.addEventListener("keydown", e => {
    if (e.key === "Enter")
        runOperation("insert");
});

// 12 首次載入頁面：繪圖並顯示預設訊息。
renderTrie(trie);
setStatus("已載入範例：CAT、CAR、CARE、DOG。");
showTrace();
