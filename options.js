async function loadSettings() {

    const result =
        await chrome.storage.local.get({
            blockedTerms: [
                "facebook",
                "instagram",
                "re:bitcoin|ethereum"
            ]
        });

    document.getElementById("terms").value =
        result.blockedTerms.join("\n");
}

async function saveSettings() {

    const terms =
        document.getElementById("terms")
        .value
        .split("\n")
        .map(x => x.trim())
        .filter(Boolean);

    await chrome.storage.local.set({
        blockedTerms: terms
    });

    document.getElementById("status").textContent =
        "Saved";

    setTimeout(() => {
        document.getElementById("status").textContent =
            "";
    }, 1500);
}

document
    .getElementById("save")
    .addEventListener("click", saveSettings);

// Syntax hints accordion
const hintsToggle = document.getElementById("hints-toggle");
const hintsBody   = document.getElementById("hints-body");

hintsToggle.addEventListener("click", () => {
    const isOpen = hintsBody.classList.toggle("open");
    hintsToggle.classList.toggle("open", isOpen);
});

loadSettings();