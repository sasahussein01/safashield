# 🛡️ SafaShield — AI Scam Message Checker

**ForgeHacks December 2026 · Track: 🔐 AI + Cybersecurity**

Paste a suspicious SMS, WhatsApp message, email, or link and get an instant scam-risk score with plain-language reasons — in **English and Arabic**, computed **entirely on your device**. Nothing you paste is uploaded.

## Problem
Bank, delivery, prize, and account-verification scams reach students and families every day, often in Arabic. Most filters are English-only, server-based (so pasting a private message means sharing it), and give a verdict with no explanation.

## Solution
SafaShield combines two transparent layers in the browser:
1. **Machine learning:** a Naive Bayes text classifier trained in-page on a small hand-labelled dataset of scam vs. legitimate messages in English and Arabic.
2. **Security heuristics:** shortened/look-alike links, raw-IP URLs, urgency pressure, requests for passwords/OTP codes, prize bait, payment demands, and account-threat impersonation.

The result is a 0–99% risk score, a verdict, *why* it was flagged, and concrete next steps ("contact the company via its official app, never the link").

## Run it (no build, no keys, no server)
```bash
# Option A: just open the file
open index.html        # or double-click it

# Option B: local server
python3 -m http.server 8000
# then visit http://localhost:8000
```
Try the three built-in examples (English scam, Arabic scam, safe message), or paste your own.

## Tests
```bash
node test.js
# PASS 99% likely-scam (English bank phish)
# PASS 99% likely-scam (Arabic bank phish)
# PASS 97% likely-scam (prize bait)
# PASS  0% probably-safe (appointment)
# PASS  0% probably-safe (Arabic reminder)
```

## Tech
Vanilla HTML/CSS/JavaScript. No dependencies, no API keys, no network calls — privacy by design, and it works offline / on low-end phones.

## Limitations (honest)
- Educational aid, not a guarantee: a "probably safe" result is not proof a message is genuine.
- The training set is intentionally small for a hackathon demo; a production version would train on a large, consented, regularly updated corpus and add sender/domain reputation checks.
- It analyses text only, not attachments or the destination page itself.

## Future work
Larger Arabic dialect dataset (Egyptian, Gulf, Levantine), screenshot/OCR input, browser-extension and WhatsApp-share integration, and a "report this scam" flow with local authorities.

## Built during the hackathon
Created from scratch during ForgeHacks December 2026 (Dec 20–27, 2026). No pre-existing project was reused.

## AI assistance disclosure
AI coding tools (Muse, an AI assistant) were used to help write and test this project's code and documentation, as permitted by the ForgeHacks rules ("AI coding tools may be used to help build your project"). The project's own AI component — the Naive Bayes classifier and heuristic engine in `app.js` — runs locally in the browser and is described above. The participant is 17 and participates with parent/legal-guardian permission, per the eligibility rules.
