// AI Shorts formula: the three locks (hook, caption, retention) applied
// beat by beat to "I Let My AI Farm a Testnet While I Slept" (30s faceless Short).
import { writeFileSync, mkdirSync } from "node:fs";

const hookLock = "HOOK 0-2s: alarm 06:00, balance moved — 'I slept, my AI farmed.'";
const captionLock = "CAPTION: word-by-word, bold white top-third, numbers yellow = proof.";
const retentionLock = "RETENTION: cut every 2s; re-hook 2:00, 3:30, 5:00; one thing broke; payoff balance now, loop tomorrow.";
const toolLock = "TOOLS: TTS, CapCut. Same locks daily.";

const formula = [hookLock, captionLock, retentionLock, toolLock].join(" ");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", formula, "utf8");
