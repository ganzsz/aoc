# Advent of Code 2026 — TypeScript

Runs on Node's built-in TypeScript support (Node ≥ 23.6), no build step.

```powershell
npm install            # once: typescript + @types/node for the editor / typecheck
npm run new            # scaffold the next day (or: npm run new -- 3)
npm run day -- 1       # run day 1 on input.test and input.real
npm run day -- 1 test  # only the test input
npm run watch -- 1     # rerun on save
npm run typecheck
```

Each day is `NN/index.ts` exporting `part1(input)` and `part2(input)`; put the example from the puzzle in
`NN/input.test`. The real input is downloaded to `NN/input.real` (gitignored) when
`../autofill/session.cookie` holds your session cookie; otherwise paste it in yourself.
Helpers live in `utils.ts`.
