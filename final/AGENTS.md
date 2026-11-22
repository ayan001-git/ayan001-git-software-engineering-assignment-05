# Repository instructions for AI coding assistants

## Purpose and architecture
Fictional four-room Smart Campus availability checker. No real reservations, personal data, network API, or persistent storage. `rooms.js` stores immutable fictional data, `validator.js` enforces time constraints, `service.js` filters and selects rooms, `app.js` handles DOM, `index.html` and `styles.css` present the UI. `tests/` contains Node built-in tests.

## Safe setup and commands
Use Node.js 18+ (Python is not required). No npm dependencies are required. Run `npm test`, `npm run check`, `npm run build`; preview with `npm run serve` and open http://127.0.0.1:8000. Never claim browser QA unless actually performed. Do not run untrusted scripts.

## Conventions and acceptance gates
Keep ES modules and pure domain functions. Use DOM `textContent` rather than interpolating user input into HTML. Preserve AC1–AC5, room filters F1–F5, frozen bookings, fail-closed invalid inputs, and the read-only scope. Run all checks after every change; inspect diff and provide evidence before proposing merge.

## Forbidden operations
Do not read, print, upload or commit secrets, credentials, tokens, personal data, or environment files. Do not deploy to production, delete repositories or run destructive commands, modify remote branches, install or update dependencies, contact external services, or execute background agents without explicit human authorization. No autonomous merge or release. Changes to dependency manifests, security policy, or public behavior require human review.

## Review gate
Propose a concise change plan, edit only approved files, report exact commands and outcomes, list unexecuted checks and residual risks. Human approval is required for any merge or deployment. If the assistant does not automatically read this file, paste its instructions into the prompt and disclose that step.
