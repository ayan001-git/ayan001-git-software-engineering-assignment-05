# Software Engineering — Assignment 05

**Student:** Tursynmamet Ayan  
**ID:** 24B032074  
**Project:** Smart Campus Room Availability Checker  
**Course practice references:** Lesson #09 and Lesson #10 (exact practice calendar dates not supplied)  
**AI assistant:** ChatGPT (GPT-6)

## Submission map
- `baseline/`: reconstructed baseline (not a historical A4 commit).
- `final/`: reviewed final code with two risk mitigations, 14 automated tests, README, and AGENTS.md.
- `evidence/`: test/build/check outputs, risk reproduction, provenance and browser observation.
- `Risk_Register.csv`: six evaluated findings across correctness, agent operations, security, maintainability, dependencies.
- Final PDF report is submitted separately via the course platform.

## Run
```sh
cd final
npm test
npm run check
npm run build
npm run serve
```
Visit http://127.0.0.1:8000 (Node 18+; no package installation).

No real bookings or personal data. All source is fictional and static. Release decision: **CONDITIONAL**; keyboard and full browser QA remain open. Browser screenshot evidence is documented in `evidence/browser-observation.md`.
