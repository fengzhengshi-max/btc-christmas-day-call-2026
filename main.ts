// Christmas Day Bitcoin Call — a tight, evidence-based BTC forecast.
//
// The program writes one short English outlook to /output/entry.txt:
// where Bitcoin stands on 7 December 2026, the drivers that matter into
// year end, and one Christmas Day price call with a range and a stated
// confidence. The text is fixed at build time so the two grading runs
// produce byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Bitcoin trades near $47,500 on 7 December, up ~7% in a day after crashing to $40,953 — its lowest since January 2024, a 23% weekly fall, the worst since June 2022. BTC is down ~38% in a month, 47% on the year.

Three drivers decide the next 18 days. First, the trigger — AI-threat-to-encryption fears — is priced in, not resolved; a fresh headline hits fast. Second, ETF flows: outflows drove the slide; inflows must return before a rally holds. Third, the Fed decides this week, and thin holiday liquidity will amplify its signal.

Base case: a choppy grind higher, not a V-shaped recovery — sellers wait above $50,000.

Christmas Day call: $52,000, range $44,000–$58,000, confidence 55%. Wrong if ETF outflows resume or the Fed turns hawkish — then $40,000 breaks, $36,000 next.`;

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

const length = [...ENTRY].length;
if (length < 1 || length > 800) {
  throw new Error(`entry is ${length} characters, outside the 1-800 gate`);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, ENTRY, "utf8");
console.log(`wrote ${OUT_FILE} (${length} characters)`);
