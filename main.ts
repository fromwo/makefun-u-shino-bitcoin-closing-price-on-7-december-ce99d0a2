import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Bitcoin closes 7 December at $42,931: the 50% retracement of the
// Dec 5 close to Dec 6 low washout on Binance BTC/USDT, where the
// relief bounce stalls while US spot ETF outflows run ten straight days.
const ENTRY =
  "$42,931 — Bitcoin closes at the 50% retracement of the Dec 5 close-to-Dec 6 low washout, as the relief bounce stalls there while US spot ETF outflows run ten straight days.";

if (ENTRY.length < 1 || ENTRY.length > 240) {
  throw new Error(`entry must be 1-240 characters, got ${ENTRY.length}`);
}
if (/\r|\n/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters`);
