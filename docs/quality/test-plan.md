# Test plan

Automated cases are defined in `src/App.test.tsx` using Vitest, jsdom and Testing Library. They cover the introduction; primary navigation; all three language choices; language persistence and document language; four project links and safe external-link attributes; mobile menu open and close; skip navigation; omission of unknown personal information and skill levels; translated contact action; and accessible selected-language state.

There are 16 test cases. They have **not been executed** because npm was not available in the implementation environment. Install Node.js and npm, run `npm install`, then `npm run test`, `npm run typecheck`, `npm run lint` and `npm run build`. Manual viewport review at the assignment's requested dimensions remains for the owner; no manual test is claimed.
