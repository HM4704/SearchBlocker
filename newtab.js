//
// Clock & date
//
function updateClock() {
    const now  = new Date();
    const h    = String(now.getHours()).padStart(2, "0");
    const m    = String(now.getMinutes()).padStart(2, "0");

    document.getElementById("clock").textContent = `${h}:${m}`;

    const days = [
        "Sonntag / Sunday",
        "Montag / Monday",
        "Dienstag / Tuesday",
        "Mittwoch / Wednesday",
        "Donnerstag / Thursday",
        "Freitag / Friday",
        "Samstag / Saturday"
    ];
    const months = [
        "Januar", "Februar", "März", "April", "Mai", "Juni",
        "Juli", "August", "September", "Oktober", "November", "Dezember"
    ];

    document.getElementById("date").textContent =
        `${days[now.getDay()]}, ${now.getDate()}. ${months[now.getMonth()]} ${now.getFullYear()}`;
}

updateClock();
setInterval(updateClock, 10_000);

//
// Greeting — changes by time of day, bilingual
//
function setGreeting() {
    const h = new Date().getHours();
    let de, en;

    if (h < 5)       { de = "Gute Nacht";     en = "Good night";      }
    else if (h < 12) { de = "Guten Morgen";   en = "Good morning";    }
    else if (h < 17) { de = "Guten Tag";      en = "Good afternoon";  }
    else if (h < 21) { de = "Guten Abend";    en = "Good evening";    }
    else             { de = "Gute Nacht";      en = "Good night";      }

    document.getElementById("greeting").textContent = `${de} · ${en}`;
}

setGreeting();

//
// Engine selection
//
const ENGINE_URLS = {
    google:     "https://www.google.com/search?q=",
    bing:       "https://www.bing.com/search?q=",
    duckduckgo: "https://duckduckgo.com/?q="
};

let activeEngine = "google";

document.querySelectorAll(".engine-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".engine-btn")
            .forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        activeEngine = btn.dataset.engine;
        document.getElementById("search-input").focus();
    });
});

//
// Rules cache
//
let blockedTerms = [];

chrome.storage.local.get({ blockedTerms: [] }, (result) => {
    blockedTerms = result.blockedTerms;
});

chrome.storage.onChanged.addListener((changes) => {
    if (changes.blockedTerms) {
        blockedTerms = changes.blockedTerms.newValue;
    }
});

function wildcardToRegex(pattern) {
    const escaped = pattern.replace(/[.+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(escaped.replace(/\*/g, ".*"), "i");
}

function findMatchingRule(query) {
    query = query.toLowerCase();
    for (const rule of blockedTerms) {
        const term = rule.trim().toLowerCase();
        if (!term) continue;

        if (term.startsWith("re:")) {
            try {
                if (new RegExp(term.substring(3), "i").test(query)) return rule;
            } catch { /* invalid regex — skip */ }
            continue;
        }

        if (term.includes("*")) {
            if (wildcardToRegex(term).test(query)) return rule;
            continue;
        }

        if (query.includes(term)) return rule;
    }
    return null;
}

//
// Block warning UI
//
function showBlockWarning(matched, query) {
    const el = document.getElementById("block-warning");
    el.innerHTML = "";

    const title = document.createElement("strong");
    title.textContent = "🚫 Suche gesperrt / Search blocked";
    el.appendChild(title);

    const de = document.createElement("div");
    de.textContent =
        `Deine Suche „${query}" wurde durch die Regel „${matched}" gesperrt.`;
    el.appendChild(de);

    const en = document.createElement("div");
    en.style.fontStyle = "italic";
    en.style.color = "rgba(255,255,255,0.6)";
    en.textContent =
        `Your search "${query}" was blocked by the rule "${matched}".`;
    el.appendChild(en);

    el.style.display = "block";
}

function hideBlockWarning() {
    document.getElementById("block-warning").style.display = "none";
}

//
// Search submission
//
document.getElementById("search-input").addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;

    const query = e.target.value.trim();
    if (!query) return;

    hideBlockWarning();

    const matched = findMatchingRule(query);
    if (matched) {
        showBlockWarning(matched, query);
        return;
    }

    location.href = ENGINE_URLS[activeEngine] + encodeURIComponent(query);
});

// Hide warning when user starts editing again
document.getElementById("search-input").addEventListener("input", hideBlockWarning);

//
// Settings link
//
document.getElementById("settings-link").addEventListener("click", (e) => {
    e.preventDefault();
    chrome.runtime.openOptionsPage();
});
