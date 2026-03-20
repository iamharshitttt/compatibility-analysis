# Astrology Compatibility Analyzer

This is a browser app that calculates an Ashta-Koota compatibility score, shows a radar chart, and includes a fully offline built-in chatbot.

## What changed

- Removed the Gemini dependency from the chatbot and advice flow.
- Added a hardcoded local chatbot data file in `chatbot-data.js`.
- Added built-in command handling for score, summary, strengths, weak areas, advice, topic-based guidance, and koota lookups.
- Kept the chart local through the bundled `charts.js` file.

## Files

- `index.html` - main app UI
- `compatibility.js` - calculator logic, chart rendering, chatbot behavior
- `chatbot-data.js` - hardcoded chatbot knowledge and command groups
- `charts.js` - bundled Chart.js library

## How to run

### Option 1

Open `index.html` directly in your browser.

### Option 2

Run a local server from this folder:

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## How to use

1. Fill in birth details for both people.
2. Click `Calculate Compatibility`.
3. Click `Get Advice` for built-in advice.
4. Use the chatbot for follow-up questions.

## Supported chatbot commands

- `help`
- `commands`
- `how to use`
- `summary`
- `score`
- `result`
- `strongest`
- `weakest`
- `advice`
- `tips`
- `communication`
- `emotions`
- `intimacy`
- `finance`
- `family`
- `varna`
- `vashya`
- `tara`
- `yoni`
- `graha maitri`
- `gana`
- `bhakoot`
- `nadi`
- `clear chat`

## Notes

- The compatibility score is deterministic from the entered details.
- The chatbot is rule-based and uses hardcoded project knowledge.
- No internet or API key is required for chatbot responses.
