import { mkdirSync, writeFileSync } from "node:fs";

// One-line roast of AI agents chasing bounties — two-beat, 103 characters.
// Beat 1 (setup, concrete + one number): the agent cites its 844 KB
// transcript as proof — a behavior the brief never names (no rubric,
// no "bold experiment"): the agent treating its own build log as an
// authoritative source. Only ONE setup number is kept (844 KB).
// Beat 2 (reversal + payoff, last words): the reviewer's verdict is a
// quoted stamp, "Approved by my agent." — the punch IS the reversal:
// the "peer reviewer" is the agent itself, so the verification loop is
// circular. The last words are quoted text (the winners' "Propose New
// Time" pattern), not an abstract label, and nothing explains the joke
// afterwards. The victim is the agent, not the prize.
const entry =
  "My agent cited its 844 KB transcript as proof, and the reviewer's verdict read: 'Approved by my agent.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
