
<details>
<summary><h2>Liesmich</h2></summary>

# Search Blocker

Eine leichtgewichtige Browser-Erweiterung für Chrome, Edge, Brave, Opera und Firefox, die Suchen mit benutzerdefinierten Schlüsselwörtern oder regulären Ausdrücken blockiert.

Wenn eine Suchanfrage einer konfigurierten Regel entspricht, wird die Suche abgefangen und durch eine lokale „Search Blocked“-Seite ersetzt.

## Funktionen

* Suchen mit bestimmten Schlüsselwörtern blockieren
* Optionale Unterstützung für reguläre Ausdrücke
* Konfiguration über die Optionsseite
* Lokale Speicherung (kein Cloud-Konto erforderlich)
* Kompatibel mit:

  * Google Search
  * Bing
  * DuckDuckGo
* Funktioniert in:

  * Google Chrome
  * Microsoft Edge
  * Brave
  * Opera
  * Mozilla Firefox

---

## Installation

### Google Chrome

1. Öffnen:

```text
chrome://extensions
```

2. Aktivieren:

```text
Developer Mode
```

3. Klicken auf:

```text
Load unpacked
```

4. Den Ordner `SearchBlocker` auswählen.

5. Die Erweiterung erscheint nun in der Erweiterungsliste.

---

### Microsoft Edge

1. Öffnen:

```text
edge://extensions
```

2. Aktivieren:

```text
Developer mode
```

3. Klicken auf:

```text
Load unpacked
```

4. Den Ordner `SearchBlocker` auswählen.

---

### Brave

1. Öffnen:

```text
brave://extensions
```

2. Aktivieren:

```text
Developer Mode
```

3. Klicken auf:

```text
Load unpacked
```

4. Den Erweiterungsordner auswählen.

---

### Opera

1. Öffnen:

```text
opera://extensions
```

2. Aktivieren:

```text
Developer Mode
```

3. Klicken auf:

```text
Load unpacked
```

4. Den Erweiterungsordner auswählen.

---

### Firefox (Temporäre Installation)

Nützlich während der Entwicklung.

1. Öffnen:

```text
about:debugging
```

2. Auswählen:

```text
This Firefox
```

3. Klicken auf:

```text
Load Temporary Add-on
```

4. Auswählen:

```text
manifest.json
```

5. Die Erweiterung bleibt aktiv, bis Firefox neu gestartet wird.

---

### Firefox (Dauerhafte Installation)

Für den regelmäßigen Gebrauch:

1. Öffnen:

```text
about:addons
```

2. Auf das Zahnrad-Symbol klicken.
3. Auswählen:

```text
Install Add-on From File...
```

4. Eine gepackte `.xpi`-Datei auswählen.

Für die dauerhafte Installation die Erweiterung packen:

```bash
zip -r SearchBlocker.zip *
```

Umbenennen:

```text
SearchBlocker.zip
```

in:

```text
SearchBlocker.xpi
```

Anschließend über Firefox installieren.

Hinweis: Je nach Firefox-Version und Einstellungen lassen sich unsignierte Erweiterungen möglicherweise nur in der Developer Edition, ESR oder bei deaktivierter Signaturprüfung installieren.

---

## Konfiguration

Die Optionsseite der Erweiterung öffnen.

Eine Regel pro Zeile eingeben:

```text
facebook
instagram
spoiler
re:bitcoin|ethereum
re:crypto.*
```

Klicken auf:

```text
Save
```

Die Regeln werden lokal im Browser gespeichert.

---

## Beispielkonfiguration

```text
facebook
instagram
reddit
re:crypto.*
re:casino|gambling
```

---

## Datenschutz

Die Erweiterung:

* Sendet keine Daten an Dritte.
* Sammelt keine Telemetrie.
* Nutzt keine externen Dienste.
* Speichert die Konfiguration ausschließlich im lokalen Speicher des Browsers.

Die gesamte Verarbeitung erfolgt lokal.

---

## Fehlerbehebung

### Firefox: „storage API will not work with a temporary addon ID“

Verwenden:

```javascript
chrome.storage.local
```

anstelle von:

```javascript
chrome.storage.sync
```

---

### Firefox: CSP-Fehler

Beispiel:

```text
Content-Security-Policy blocked an inline script
```

Lösung:

Das gesamte JavaScript in separate `.js`-Dateien auslagern.

Nicht verwenden:

```html
<script>
...
</script>
```

oder:

```html
<button onclick="...">
```

im HTML.

---

### Erweiterung lädt, blockiert aber nicht

Prüfen:

1. Regeln wurden gespeichert.
2. Suchanfrage enthält einen blockierten Begriff.
3. Browser-Erweiterung wurde neu geladen.
4. Die Suchmaschine verwendet den Standard-Abfrageparameter `q=`.

---

## Funktionsweise

Die Erweiterung überwacht Navigationsereignisse des Browsers.

Wenn eine URL geladen wird, führt die Erweiterung Folgendes aus:

1. Entnimmt die Suchanfrage (`q=`-Parameter).
2. Vergleicht sie mit den konfigurierten Blockierregeln.
3. Bei einem Treffer:

   * Die Navigation wird abgebrochen.
   * Der Nutzer wird auf eine lokale „Search Blocked“-Seite umgeleitet.

Beispiel:

```text
https://www.google.com/search?q=facebook+login
```

wird blockiert, wenn das Schlüsselwort:

```text
facebook
```

in der Blockierliste enthalten ist.

---

## Unterstützte Regeln

### Einfaches Schlüsselwort

```text
facebook
```

Blockiert:

```text
facebook
facebook login
how to use facebook
```

---

### Platzhalter-Regeln

Das Zeichen `*` passt auf jede beliebige Zeichenfolge.

Beispiele:

facebook
crypto*
*casino*
bitcoin*wallet
*.onion

Bedeutung:

- `crypto*` → beginnt mit crypto
- `*casino*` → enthält casino
- `bitcoin*wallet` → bitcoin gefolgt von wallet
- `*.onion` → enthält Text, der auf .onion endet

---

### Regulärer Ausdruck

Einer Regel voranstellen:

```text
re:
```

Beispiel:

```text
re:bitcoin|ethereum
```

Blockiert:

```text
bitcoin wallet
ethereum staking
```

---

Beispiel:

```text
re:crypto.*
```

Blockiert:

```text
crypto tax
cryptocurrency wallet
crypto exchange
```


---

## Lizenz

MIT-Lizenz

</details>

<details>
<summary><h2>Readme</h2></summary>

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

For regular use, install from a packaged `.xpi` file.

#### 1. Build the `.xpi`

Package the extension:

```bash
./build.sh
```

This creates:

```text
dist/SearchBlocker.xpi
```

#### 2. (Optional) Sign the `.xpi`

Unsigned `.xpi` files install only in Firefox Developer Edition, ESR, or Nightly.

To install in regular Firefox, sign it through Mozilla's AMO (free, unlisted):

```bash
export WEB_EXT_API_KEY="your-amo-jwt-issuer"
export WEB_EXT_API_SECRET="your-amo-jwt-secret"
./build.sh --sign
```

Get AMO API credentials at `https://addons.mozilla.org/developers/api/key/`.

`web-ext sign` writes the signed file as:

```text
dist/<extension-id>-<version>.xpi
```

with `SearchBlocker.xpi` as a symlink pointing to it.

#### 3. Install in Firefox

1. Open:

```text
about:addons
```

2. Click the gear icon.
3. Choose:

```text
Install Add-on From File...
```

4. Select the `.xpi` file (signed, or unsigned on Developer Edition / ESR / Nightly).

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

## License

MIT License

</details>
