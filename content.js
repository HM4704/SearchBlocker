console.log("SearchBlocker content.js loaded");

//
// Rules cache — loaded once at startup, kept fresh via onChanged.
// This allows event handlers to check synchronously, which is
// required for event.preventDefault() to work.
//
let blockedTerms = [];

chrome.storage.local.get({ blockedTerms: [] }, (result) => {
    blockedTerms = result.blockedTerms;
    console.log("SearchBlocker: loaded", blockedTerms.length, "rules");
});

chrome.storage.onChanged.addListener((changes) => {
    if (changes.blockedTerms) {
        blockedTerms = changes.blockedTerms.newValue;
        console.log("SearchBlocker: rules updated", blockedTerms.length, "rules");
    }
});

function wildcardToRegex(pattern) {
    const escaped = pattern.replace(
        /[.+?^${}()|[\]\\]/g,
        "\\$&"
    );
    return new RegExp(
        escaped.replace(/\*/g, ".*"),
        "i"
    );
}

// Synchronous — relies on the cache, no await needed.
function findMatchingRule(query) {

    query = query.toLowerCase();

    for (const rule of blockedTerms) {

        const term = rule.trim().toLowerCase();

        if (!term) continue;

        //
        // Regex rule
        //
        if (term.startsWith("re:")) {
            try {
                const re = new RegExp(term.substring(3), "i");
                if (re.test(query)) return rule;
            } catch {
                console.warn("SearchBlocker: invalid regex:", term);
            }
            continue;
        }

        //
        // Wildcard rule
        //
        if (term.includes("*")) {
            if (wildcardToRegex(term).test(query)) return rule;
            continue;
        }

        //
        // Literal rule
        //
        if (query.includes(term)) return rule;
    }

    return null;
}

function redirectToBlockPage(matched, query) {
    // Content scripts cannot navigate to moz-extension:// URLs directly —
    // Firefox blocks it as cross-origin. Ask the background script to do
    // the tab navigation instead.
    chrome.runtime.sendMessage({ type: "block", matched, query });
}

//
// Intercept form submissions (standard search engines).
// Must be synchronous — preventDefault() is ignored after an await.
//
document.addEventListener(
    "submit",
    (event) => {

        const form = event.target;

        const input = form.querySelector('input[name="q"]');
        const query = input ? input.value.trim() : "";

        if (!query) return;

        const matched = findMatchingRule(query);

        if (!matched) return;

        event.preventDefault();
        event.stopImmediatePropagation();

        console.log("SearchBlocker: blocked submit for query:", query);

        redirectToBlockPage(matched, query);
    },
    true
);

//
// Intercept Enter key on search inputs.
// Google and Bing navigate via JS without firing a submit event,
// so we need this as well. Also synchronous for the same reason.
//
document.addEventListener(
    "keydown",
    (event) => {

        //if (event.key !== "Enter") return;

        const target = event.target;

        //if (!(target instanceof HTMLInputElement)) return;

        //Only act on likely search inputs
        const name = (target.name || "").toLowerCase();
        const role = (target.getAttribute("role") || "").toLowerCase();
        const type = (target.type || "text").toLowerCase();

        const isSearchInput =
            name === "q" ||
            name === "search" ||
            role === "combobox" ||
            role === "searchbox" ||
            type === "search";

        if (!isSearchInput) return;

        const query = target.value.trim();

        if (!query) return;

        const matched = findMatchingRule(query);

        if (!matched) return;

        event.preventDefault();
        event.stopImmediatePropagation();

        console.log("SearchBlocker: blocked keydown for query:", query);

        redirectToBlockPage(matched, query);
    },
    true
);
