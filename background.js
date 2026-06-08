console.log("SearchBlocker background.js loaded");

//
// Icon helpers — green shield (normal) / red shield (blocked)
//
const ICONS_NORMAL = {
    16:  "icons/icon_16.png",
    32:  "icons/icon_32.png",
    48:  "icons/icon_48.png",
    128: "icons/icon_128.png"
};
const ICONS_BLOCKED = {
    16:  "icons/icon_16_blocked.png",
    32:  "icons/icon_32_blocked.png",
    48:  "icons/icon_48_blocked.png",
    128: "icons/icon_128_blocked.png"
};

function setIcon(tabId, blocked) {
    const path = blocked ? ICONS_BLOCKED : ICONS_NORMAL;
    chrome.action.setIcon({ tabId, path });
    chrome.action.setTitle({
        tabId,
        title: blocked
            ? "SearchBlocker — Suche gesperrt / Search blocked"
            : "SearchBlocker — Aktiv / Active"
    });
}

// Reset icon to green when the user navigates away from the block page
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    if (changeInfo.status !== "loading") return;
    const url = tab.url || "";
    if (!url.includes("blocked.html")) {
        setIcon(tabId, false);
    }
});

// Open options page when the toolbar icon is clicked
chrome.action.onClicked.addListener(() => {
    chrome.runtime.openOptionsPage();
});

//
// Shared helpers
//
async function getBlockedTerms() {
    const result = await chrome.storage.local.get({
        blockedTerms: ["facebook", "instagram", "gambling"]
    });
    return result.blockedTerms
        .map(x => x.trim().toLowerCase())
        .filter(x => x.length > 0);
}

function extractQuery(urlString) {
    try {
        const url = new URL(urlString);
        return (
            url.searchParams.get("q") ||
            url.searchParams.get("p") ||
            ""
        ).toLowerCase();
    } catch {
        return "";
    }
}

function wildcardToRegex(pattern) {
    const escaped = pattern.replace(/[.+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(escaped.replace(/\*/g, ".*"), "i");
}

//
// Content scripts cannot navigate to moz-extension:// URLs directly
// (Firefox blocks it as a cross-origin violation). Instead, content.js
// sends a "block" message here and we do the tab navigation ourselves.
//
chrome.runtime.onMessage.addListener((message, sender) => {
    if (message.type !== "block") return;

    const blockUrl =
        chrome.runtime.getURL("blocked.html") +
        "?term="  + encodeURIComponent(message.matched) +
        "&query=" + encodeURIComponent(message.query);

    setIcon(sender.tab.id, true);
    chrome.tabs.update(sender.tab.id, { url: blockUrl });
});

chrome.webNavigation.onCommitted.addListener(
    async (details) => {

        // Ignore iframes
        if (details.frameId !== 0) return;

        const query = extractQuery(details.url);
        if (!query) return;

        const blockedTerms = await getBlockedTerms();

        let matched = null;

        for (const rule of blockedTerms) {

            if (rule.startsWith("re:")) {
                try {
                    const re = new RegExp(rule.substring(3), "i");
                    if (re.test(query)) { matched = rule; break; }
                } catch {
                    console.warn("Invalid regex:", rule);
                }
                continue;
            }

            if (rule.includes("*")) {
                if (wildcardToRegex(rule).test(query)) { matched = rule; break; }
                continue;
            }

            if (query.includes(rule.toLowerCase())) {
                matched = rule;
                break;
            }
        }

        if (!matched) return;

        const blockUrl =
            chrome.runtime.getURL("blocked.html") +
            "?term="  + encodeURIComponent(matched) +
            "&query=" + encodeURIComponent(query);

        setIcon(details.tabId, true);

        chrome.tabs.update(details.tabId, { url: blockUrl });
    }
);
