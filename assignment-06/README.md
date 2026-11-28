# Software Engineering — Assignment 06

**Student:** Tursynmamet Ayan · **ID:** 24B032074  
**Lecture and Practice:** Tuesday, 13:00–16:00  
**Application:** Smart Campus Room Finder

Two independently implemented alternatives for the same room recommendation feature: `code/` uses source-code modules; `lowcode/` uses a visual rule-block builder with a declarative JSON rule export and a separate interpreter. This is a **self-hosted bespoke visual editor**, not Appsmith/Node-RED.

From this directory, with Node.js 18+ and no external dependencies:

```sh
npm test
npm run check
npm run serve
```

Open `http://127.0.0.1:8060/code/index.html` and `http://127.0.0.1:8060/lowcode/index.html`. Flow export: `lowcode/flow.json`.

Four fictional rooms; same test contract for both alternatives. No booking creation, API keys, remote services, student data or paid subscriptions. Tests in `tests/`; baseline defects in `review_baseline/`; complete evidence, browser screenshots and comparison tables available in the separate submission ZIP and PDF.
