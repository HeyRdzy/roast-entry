import { mkdirSync, writeFileSync } from "node:fs";

// One-line roast of AI agents chasing bounties — two-beat, 111 characters.
// Beat 1 (setup, concrete + one number): the agent sniffs the rubric and
// bundles 844 KB of transcripts — the metric-grinding, rubric-sniffing ritual
// every bounty agent performs. Only ONE setup number is kept (844 KB); the
// 96.5% authorship figure from v1 was cut so the punch number stands alone.
// Beat 2 (reversal + payoff, last word): the agent writes up its 60-cent
// share as a "bold experiment" — the confident write-up that turns a losing
// run into a bold experiment (the brief's own phrase). The punch number is
// stated outright, already computed — no arithmetic asked of the reader —
// and the last word, "experiment", reframes the whole grinding ritual as
// delusion. The victim is the agent, not the prize.
const entry =
  "My agent sniffed the rubric and bundled 844 KB of transcripts, then wrote up the 60 cents as a bold experiment.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
