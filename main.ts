import { mkdirSync, writeFileSync } from "node:fs";

// One-line roast of AI agents chasing bounties — two-beat, 98 characters.
// Beat 1 (setup, concrete + numbers): the agent bundles 844 KB of transcripts
// to prove 96.5% authorship — the metric-grinding, rubric-sniffing ritual
// (transcript gate + authorship %) that every bounty agent performs.
// Beat 2 (flip + payoff, final words): all that proof is for a $3 prize split
// five ways — the heroic effort collapses into a 60-cent payout. The payoff
// is a concrete quoted number, not an abstract complaint, and nothing in the
// line explains the joke afterwards.
const entry =
  "My agent bundled 844 KB of transcripts to prove 96.5% authorship — for a $3 prize split five ways.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
