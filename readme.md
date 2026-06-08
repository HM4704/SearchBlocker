# Search Blocker

A lightweight browser extension for Chrome, Edge, Brave, Opera, and Firefox that blocks searches containing user-defined keywords or regular expression patterns.

When a search query matches a configured rule, the search is intercepted and replaced with a local "Search Blocked" page.

## Features

* Block searches containing specific keywords
* Optional regular expression support
* Configuration via Options page
* Local storage (no cloud account required)
* Compatible with:

  * Google Search
  * Bing
  * DuckDuckGo
* Works in:

  * Google Chrome
  * Microsoft Edge
  * Brave
  * Opera
  * Mozilla Firefox

---


## How It Works

The extension monitors browser navigation events.

When a URL is loaded, the extension:

1. Extracts the search query (`q=` parameter).
2. Compares it against the configured block rules.
3. If a match is found:

   * Navigation is interrupted.
   * The user is redirected to a local "Search Blocked" page.

Example:

```text
https://www.google.com/search?q=facebook+login
```

will be blocked if the keyword:

```text
facebook
```

exists in the block list.

---

## Supported Rules

### Simple Keyword

```text
facebook
```

Blocks:

```text
facebook
facebook login
how to use facebook
```

---

### Wildcard Rules

The `*` character matches any sequence of characters.

Examples:

facebook
crypto*
*casino*
bitcoin*wallet
*.onion

Meaning:

- `crypto*` → starts with crypto
- `*casino*` → contains casino
- `bitcoin*wallet` → bitcoin followed by wallet
- `*.onion` → contains text ending in .onion

---

### Regular Expression

Prefix a rule with:

```text
re:
```

Example:

```text
re:bitcoin|ethereum
```

Blocks:

```text
bitcoin wallet
ethereum staking
```

---

Example:

```text
re:crypto.*
```

Blocks:

```text
crypto tax
cryptocurrency wallet
crypto exchange
```

---

## Installation

### Google Chrome

1. Open:

```text
chrome://extensions
```

2. Enable:

```text
Developer Mode
```

3. Click:

```text
Load unpacked
```

4. Select the `SearchBlocker` folder.

5. The extension should now appear in the extensions list.

---

### Microsoft Edge

1. Open:

```text
edge://extensions
```

2. Enable:

```text
Developer mode
```

3. Click:

```text
Load unpacked
```

4. Select the `SearchBlocker` folder.

---

### Brave

1. Open:

```text
brave://extensions
```

2. Enable:

```text
Developer Mode
```

3. Click:

```text
Load unpacked
```

4. Select the extension folder.

---

### Opera

1. Open:

```text
opera://extensions
```

2. Enable:

```text
Developer Mode
```

3. Click:

```text
Load unpacked
```

4. Select the extension folder.

---

### Firefox (Temporary Installation)

Useful during development.

1. Open:

```text
about:debugging
```

2. Select:

```text
This Firefox
```

3. Click:

```text
Load Temporary Add-on
```

4. Select:

```text
manifest.json
```

5. The extension remains active until Firefox is restarted.

---

### Firefox (Permanent Installation)

For regular use:

1. Open:

```text
about:addons
```

2. Click the gear icon.
3. Choose:

```text
Install Add-on From File...
```

4. Select a packaged `.xpi` file.

For permanent installation, package the extension:

```bash
zip -r SearchBlocker.zip *
```

Rename:

```text
SearchBlocker.zip
```

to:

```text
SearchBlocker.xpi
```

Then install via Firefox.

Note: Depending on Firefox version and settings, unsigned extensions may only install in Developer Edition, ESR, or when signature enforcement is disabled.

---

## Configuration

Open the extension Options page.

Enter one rule per line:

```text
facebook
instagram
spoiler
re:bitcoin|ethereum
re:crypto.*
```

Click:

```text
Save
```

The rules are stored locally in the browser.

---

## Example Configuration

```text
facebook
instagram
reddit
re:crypto.*
re:casino|gambling
```

---

## Privacy

The extension:

* Does not send data anywhere.
* Does not collect telemetry.
* Does not use external services.
* Stores configuration only in browser local storage.

All processing happens locally.

---

## Troubleshooting

### Firefox: "storage API will not work with a temporary addon ID"

Use:

```javascript
chrome.storage.local
```

instead of:

```javascript
chrome.storage.sync
```

---

### Firefox: CSP Error

Example:

```text
Content-Security-Policy blocked an inline script
```

Solution:

Move all JavaScript into separate `.js` files.

Do not use:

```html
<script>
...
</script>
```

or:

```html
<button onclick="...">
```

inside HTML.

---

### Extension Loads But Does Not Block

Verify:

1. Rules have been saved.
2. Search query contains a blocked term.
3. Browser extension has been reloaded.
4. Search engine uses a standard `q=` query parameter.

---

## License

MIT License
