# Devpost submission text — SafaShield (copy/paste)

**Project title:** SafaShield — AI Scam Message Checker (English + Arabic, on-device)

**Tagline / short description:** Paste a suspicious message and get an instant, explained scam-risk score. A Naive Bayes model + security heuristics run entirely in your browser — in English and Arabic, with nothing uploaded.

**Track:** 🔐 AI + Cybersecurity

## Inspiration / Problem
Scam messages impersonating banks, delivery companies, and prize draws hit students and families constantly — in Egypt and across the Arabic-speaking world, they often arrive in Arabic. Existing checkers are mostly English-only, send your private message to a server, and just say "spam" without teaching you why.

## What it does
You paste a message (or tap a built-in English/Arabic example). SafaShield returns a 0–99% scam-risk score, a clear verdict, the specific red flags it found (shortened link, urgency, OTP request, prize bait…), and what to do next.

## How we built it
Vanilla HTML/CSS/JS, no dependencies. A Naive Bayes text classifier is trained in the browser on a hand-labelled English+Arabic dataset of scam vs. legitimate messages; its probability is combined with transparent, weighted security heuristics (link tricks, urgency, credential requests, impersonation). Everything runs client-side: no server, no account, no tracking — which matters when the message contains personal details, and lets it work offline on low-end phones.

## Challenges
Balancing the ML score with heuristics so ordinary messages ("your appointment is tomorrow") stay near 0% while Arabic bank phish scores 99%; writing explanations a non-technical family member can act on; keeping it dependency-free so anyone can open `index.html` and judge it instantly.

## Accomplishments
Working bilingual demo with explainable results and automated tests (5/5 passing: English phish 99%, Arabic phish 99%, prize bait 97%, safe messages 0%).

## What we learned
Explainability is the product: people don't just need a score, they need the *reason* so they recognise the next scam themselves. Arabic-first security tooling is underserved and high-impact.

## What's next
Larger dialect dataset, screenshot/OCR input, sender/domain reputation, and a one-tap "report this scam" flow.

## Built with
JavaScript, HTML, CSS, Naive Bayes (implemented from scratch)

## AI assistance disclosure
AI coding tools (Muse) helped write/test code and docs, as allowed by the rules. The project's own AI (Naive Bayes + heuristics) runs locally in the browser. Participant is 17, participating with parent/legal-guardian permission.

---
## Submission checklist (deadline Sun Dec 27, 2026, 12:00 PM ET = 19:00 Cairo)
1. ☑ Parent/legal guardian permission obtained — Mustafa confirmed "تم" on 2026-12-21 (organizers may ask for confirmation).
2. ☐ Register on Devpost + join ForgeHacks Dec 2026; list all team members (solo is fine).
3. ☐ Push this folder to a public GitHub repo (or share privately with organizers if asked).
4. ☑ Demo video recorded: assets/safashield-demo.mp4 (51s, captions). ☐ Upload public to YouTube/Vimeo and add link.
5. ☑ Screenshots ready in assets/ (home, English scam, Arabic scam, safe, how-it-works). ☐ Add to Devpost gallery.
6. ☐ Paste the text above, select AI + Cybersecurity track, add repo + video links.
7. ☐ Submit before 19:00 Cairo on Dec 27 — aim for Dec 26 to be safe. Incomplete submissions (missing video/code) are not judged.
