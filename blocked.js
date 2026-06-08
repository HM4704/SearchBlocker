const p = new URLSearchParams(window.location.search);

document.getElementById("term").textContent  = p.get("term")  || "";
document.getElementById("query").textContent = p.get("query") || "";

// Go Back button.
// history.back() works when the block page was reached via a tab redirect
// (which is how background.js navigates to it). If there's no history entry
// to go back to, we fall back to closing the tab.
const btnBack = document.getElementById("btn-back");

btnBack.addEventListener("click", () => {
    if (history.length > 1) {
        history.back();
    } else {
        // Opened in a fresh tab with no prior history — nothing to go back to
        window.close();
        // If window.close() was blocked (browser may refuse for non-script-opened tabs),
        // disable the button so the user knows it didn't work
        setTimeout(() => { btnBack.disabled = true; btnBack.textContent = "Nothing to go back to"; }, 200);
    }
});
