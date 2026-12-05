// ETH Tomorrow: Sharpest Price Call Wins $3 — at most 600 characters:
// a price target for ETH tomorrow, a thesis, and an invalidation
// level. Facts at prep (Finnhub, 2026-12-05 17:07 UTC): ETH $1,317.60,
// day low $1,243.20 after breaking the Dec 4 low of $1,300, Dec 4 close
// $1,414.43, spot ETH ETFs lost $155.3M on Dec 3. Call: $1,280 — the
// liquidation cascade drags ETH toward its low; invalidated by a daily
// close back above the Dec 4 close of $1,414.
import * as fs from "node:fs";

const CALL = "ETH trades at $1,280 tomorrow.";
const THESIS =
  "Bitcoin's liquidation cascade drags ETH with it — ETH already broke its $1,300 Dec 4 low to $1,243 today, and spot ETH ETFs lost $155.3M on Dec 3, so dip buyers are spent.";
const INVALIDATION =
  "Invalidation: a daily close back above $1,414, the Dec 4 close, means buyers stepped in and the call is wrong.";

const line = `${CALL} ${THESIS} ${INVALIDATION}`;
const chars = [...line].length;

if (chars < 1 || chars > 600) {
  throw new Error(`entry is ${chars} chars, must be 1-600`);
}
if (line.trim() !== line || line.includes("\n")) {
  throw new Error("entry must be one trimmed line");
}
if (!/\$1,280/.test(line)) {
  throw new Error("entry must give one clear price target");
}
if (!/Invalidation:.*\$1,414/.test(line)) {
  throw new Error("entry must give a precise invalidation level");
}
if (!/liquidation cascade|ETF/.test(line)) {
  throw new Error("thesis must name a causal mechanism");
}
if (!/\$1,243/.test(line)) {
  throw new Error("thesis must name the broken low it trades toward");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${chars} chars to /output/entry.txt`);
