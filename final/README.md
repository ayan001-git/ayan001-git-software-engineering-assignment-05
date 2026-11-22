# Smart Campus Room Availability Checker — Assignment 05

A fictional, static four-room availability checker reconstructed from Assignment 03 source and Assignment 04 report. **This is a reconstruction, not the lost original Assignment 04 source.** No real reservations are made.

## Requirements
Node.js 18+ for local preview (Python not required). No external packages or installation necessary.

## Commands
- `npm test`: automated Node tests
- `npm run check`: JavaScript syntax checks
- `npm run build`: copy static release assets into `build/`
- `npm run serve`: serve at http://127.0.0.1:8000

## Architecture
`rooms.js`: four frozen fictional rooms and fixed 09:00 demo clock; `validator.js`: time parser and validation; `service.js`: capacity/equipment filtering and selected-room checking; `app.js`: DOM events and rendering; `tests/`: regression and risk mitigation tests.

## Acceptance criteria
1. AC1: only integer minute intervals, `0 <= start < end <= 1440`, with start strictly after 09:00.
2. AC2: duration <=120 minutes, exactly 120 allowed.
3. AC3: blocked rooms always unavailable; room lookup fails closed.
4. AC4: overlapping intervals are rejected; touching endpoints allowed.
5. AC5: four independent immutable room schedules; capacity and all-required-equipment filters, clear no-match state, room switching refreshes schedule and clears stale feedback.

## Known limits
No browser automation, physical device, keyboard-only or screen-reader testing has been executed in this package. One browser screenshot demonstrating a free slot was provided by the student and is documented in evidence. Demo clock is fixed; no backend, persistence or live data. The filtering form relies on native browser constraints for attendee count; the domain filter itself does not validate malformed attendee input. No dependencies need pinning because package.json declares none.

## AI instructions
See `AGENTS.md`. All AI findings must be independently verified before approval.
