# Decisions

## 2026-12-22: Release gate redesign

- **Direction: "Release gate"**, chosen from three hero mock-ups (`mockups/hero/?v=2`). It leads with QA, and the gate shows how I test: manual QA, then API, then UI automation, then AI evaluation, then release.
- **Hero:** no separate "Watch the video" or "Email me" buttons, because the video has its own Play button and the header already has Email me. My photo sits on the video and hides while it plays.
- **Credentials under the intro:** Certified AI-Empowered SAFe 6 Practitioner (Scaled Agile) and Licensed Electronics Engineer (ECE, PRC). Uses the resume's wording, with no Scaled Agile logo or badge.
- **Location:** "Philippines", not "Cebu City".
- **Apps:** CRTVS (was MacCreatives), SLCE (was Cutlab), STSH, HRZN and Project 70 (in design), each with its own static logo. Logos were drawn for this site:
  - STSH: a coin dropping into a stash box (option A1).
  - Project 70: a "70" whose 7 carries a resistor and whose 0 wears an engineering hard hat (option B1).
- **AI tools shown:** Claude, ChatGPT, Microsoft Copilot and Google Gemini, each with its logo.
- **Kept:** the hero video and captions, the logo strip, the skills list, the contact section, the floating pause-motion button and reduced-motion support.
- **Phones:** a menu button replaces the hidden nav, the gate shows short labels, and the layout was checked from 320 to 1920 px wide.

Mock-ups for reference: `mockups/hero/` and `mockups/site/`.
- **2026-12-22:** Renamed MacCreatives to CRTVS and Cutlab to SLCE to match STSH and HRZN. The SLCE card mentions the planned Claude chat, marked as planned.

## 2026-12-23: Version 1 of the proof-first redesign (approved December 23, 2026)

- **Visitors:** recruiters and hiring managers first, freelance clients second. They skim for role, proof and résumé.
- **Keep:** the release-gate idea, the film, the photo and the dark palette with green and orange. The content and proof are what change.
- **Order:** QA work leads. The five apps become a short list with details behind a tap. The target was about 6 phone screens (it was 14.4). The approved design is 7.4.
- **Main action:** "Download résumé" in the first screen. "Email me" stays in the header only.
- **Case study:** one, about the AI-assisted Playwright project, built around one real finding: what the tests caught, how it was proved, what I decided.
- **Real proof:** use real reports and screenshots with sample data. Nothing from Xerox or Accenture.
- **Wording:** "contributed to zero critical production defect leakage", on the site and in the film. The site, film and résumé must agree. Cut any number that cannot be backed up.
- **Ship date:** January 6, 2027.
- **Later list:** blog, contact form, light theme, and the film. The film keeps its current version for launch and gets planned after the site is done, including the "contributed to" wording and the new ending.

Must happen before it ships:

- [x] The résumé PDF in `assets/` is replaced. It is the new résumé without the phone number and the claim awaiting approval.
- [x] The 47-test Playwright branch is tested and merged to `main` (pull request 1, December 23, 2026).
- [x] The numbers the site uses match the new résumé.
- [x] The "47 / 47 passed" animation is gone. The saved report from December 21, 2026 shows 45 passed and 2 skipped (the live Claude checks), on Chromium only.
- [x] The case study describes the rules Claude follows, taken from the code. It shows no Claude results until a real run is recorded, and never sample results without a label.

- **Direction chosen: "The Release Gate"** (`mockups/main/gate.html`), with the photo in full colour. The Test Report and The Case File were not chosen.
- **Key screens approved:** main page, Playwright case study, page not found, and film error (`mockups/key/`). Onboarding, settings and account deletion do not apply, because the site has no accounts or saved data.
- **Built on `redesign/release-gate`:** the app animations, longer job bullets, "From circuits to AI" story and section menu are not in the approved design, so they are off the page. The app logos were kept.

## 2026-12-23: Animated scenes (approved December 23, 2026)

- **Why:** the first release-gate build felt too basic, with one moving part and one work picture. The wording, colors, photo and page order stay the same.
- **Approved mock-up:** `mockups/alive/`. Each step is now a scene: a build moving through 3D gates, a bug to find, API tests to send, a replay of a real checkout test bug, a sample AI call to check, and a large preview for each app.
- **Samples:** the order, API, call and app previews are labeled as samples or illustrations. The checkout replay uses real screenshots of the public demo shop, slowed down.
- **Length:** about 10 phone screens, up from 7.4, because the scenes need room.
- **Still to check:** the 3D gates on a real iPhone. The WebKit test browser on Windows cannot show 3D.
