# Road to HTB CDEP

A field guide from DE&TH DIARIES for analysts working toward Hack The Box Certified Detection Engineering Principal.

[Read the guide](https://killandysec.github.io/road-to-detection-engineering/) · [Open the Markdown checklist](roadmap.md) · [DE&TH DIARIES](https://deathdiaries.com/blogs/road-to-htb-cdep/) · [What changed](CHANGELOG.md)

## How to use it

1. Start with the Purple introduction and the range. Check your existing Academy progress first.
2. Work through the 25 stages in order. If you can demonstrate a skill, skip that review. Complete every official module and assessment in Academy.
3. Use the short exercises to decide how much outside study you need. The sample CSV in stage 02 is invented and can be reused for the C and detection exercises.
4. Practice on an unfamiliar case and finish a report under a time limit before entering the exam.

The page saves completed stage IDs locally in the current browser. Each site and browser has its own copy. Clearing site data removes it. Nothing syncs to HTB. The Markdown file has an independent checklist.

The [official path](https://academy.hackthebox.com/path/preview/detection-engineer) covers 13 modules and 250 sections. Check the [exam rules](https://academy.hackthebox.com/preview/certifications/htb-certified-detection-engineering-principal) before booking. The prerequisites, practice case and schedule here are independent study recommendations except where explicitly identified as HTB requirements.

## Maintain the guide

Edit the structured content in `data.js`, preserve existing topic IDs and run `node generate-markdown.cjs` to rebuild both `index.html` and `roadmap.md`. The generator checks module order, section counts and internal links. No packages are required. The page works without JavaScript. Progress and resume controls use `app.js`.

Preview with `python3 -m http.server 8000 --bind 127.0.0.1` from this directory. GitHub Pages uses the repository root. Keep the DE&TH DIARIES copy in sync with the source, styles, browser script and generator. The two editions have distinct canonical URLs.

The page keeps the DE&TH wordmark and purple industrial artwork. Credits for the BLAME! panels by Tsutomu Nihei are linked on the page. HTB course content and lab answers remain on Academy.
