# Repository instructions for AI coding assistants

## Purpose and architecture
Fictional four-room Smart Campus availability checker. No real reservations, personal data, network API, or persistent storage. `final/rooms.js` stores immutable fictional data, `final/validator.js` enforces time constraints, `final/service.js` filters and selects rooms, and `final/app.js` handles DOM. `final/tests/` contains Node built-in tests.

## Safe commands
Within `final/`, use Node.js 18+ and run `npm test`, `npm run check`, `npm run build`, `npm run serve`. No npm installation or Python is necessary. Never claim browser tests unless evidence exists.

## Conventions and acceptance
Keep ES modules and pure domain functions. Use `textContent` for DOM output. Preserve AC1–AC5, F1–F5, frozen bookings, strict overlap and fail-closed invalid inputs. Inspect proposed changes and rerun all checks before approval.

## Forbidden actions
Never expose or commit credentials, tokens, private data, or `.env` files. No production deployments, destructive shell commands, unapproved dependencies, remote pushes, merges, or externally operating agents. Do not modify baseline evidence.

## Review gate
Make a plan first; propose narrow diffs, show exact commands and observed results, list limitations and residual risks. Human approval required before any merge or deployment. If this file is not automatically read by the AI assistant, paste relevant instructions explicitly and disclose it.
