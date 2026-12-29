/*
 * 全站共用的手機導覽選單。
 * 原本分散在五個 HTML 頁尾的相同程式碼集中至此，行為不變。
 * 選單字體與顏色：css/style.css；手機版展開位置：css/layout.css。
 */

// 01 點擊手機選單按鈕，切換 .open 狀態。
document.getElementById("menuToggle")?.addEventListener("click", () =>
    document.querySelector(".main-nav")?.classList.toggle("open")
);

// 02 點擊任何章節連結後，收起手機選單。
document.querySelectorAll(".main-nav a").forEach(a =>
    a.addEventListener("click", () =>
        document.querySelector(".main-nav")?.classList.remove("open")
    )
);
