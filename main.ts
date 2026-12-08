import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const FORMULA =
  'You are a senior TypeScript engineer. In one pass, build a clean, zero-bug {APP} — {FEATURES} — in TypeScript with strict mode on: no any, no @ts-ignore, no non-null assertions, no unchecked casts. Model every state with discriminated unions and readonly types; handle every error explicitly with Result<T, E> — never throw across a boundary, never swallow an error. Write failing tests for {FEATURES} first, then the smallest code that passes them. Run {COMMANDS}: build, test, lint — all three must pass with zero warnings or the app is not shipped. Before calling it done, show the build log, test results, lint output, and a manual check of every feature in {FEATURES}. If any check fails, fix the cause, never the test, and rerun all three gates from scratch. Keep functions under 30 lines; delete dead code before the final gate. Parameters: {APP}, {FEATURES}, {COMMANDS}. Variants: minimal — smoke tests only; strict — add property tests and full branch coverage.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), FORMULA, 'utf8');
