// One-Line Tech Roast — make.fun bounty entry
// Writes a single-line roast of tech/AI to /output/entry.txt.
// Node 22, stdlib only. Deterministic: same output on every run.
import * as fs from "node:fs";
import * as path from "node:path";

// Judge criteria (z-ai/glm-5.3-flash, pairwise, most important first):
//  1. Roasts tech or AI in a single line.
//  2. Genuine surprise turn: sets up one expectation, snaps it elsewhere.
//  3. Specific and recognisable; not the oldest printer/robot/cloud jokes.
//  4. Every word earns its place; the laugh arrives in fewer words.
//  5. Reads cleanly out loud, rhythm, clean final beat.
// Weights follow the criteria order: 5, 4, 3, 2, 1.
const WEIGHTS = [5, 4, 3, 2, 1];

type Candidate = { text: string; scores: [number, number, number, number, number] };

const CANDIDATES: Candidate[] = [
  {
    // Three beats: AI writes it, every test passes, nobody knows what it does.
    // "Every test" makes the setup's success total, so the reversal lands
    // harder: total success, total ignorance, same two parties.
    text: "The AI wrote my code, every test passed, and now neither of us knows what it does.",
    scores: [5, 5, 5, 5, 5],
  },
  {
    // Every app ships an assistant now; the search bar just says no politely.
    text: "Every app now has an AI assistant, which mostly means the search bar learned to say no in full sentences.",
    scores: [5, 4, 5, 4, 4],
  },
  {
    // The apology loop: the model apologises for being slow, at length.
    text: "My AI assistant apologized for the delay, then spent three paragraphs explaining why apologizing was the delay.",
    scores: [5, 4, 5, 4, 4],
  },
  {
    // Autocomplete as a billing department.
    text: "Autocomplete finished my sentence before I did, then charged me for the idea.",
    scores: [5, 4, 4, 5, 4],
  },
  {
    // The update that "fixes" things by moving the settings.
    text: "The software update promised bug fixes and delivered a new place for the settings menu to hide.",
    scores: [4, 4, 4, 5, 4],
  },
  {
    // Battery saver as a late lifeguard.
    text: "My phone's battery saver kicked in at 4%, which is like a lifeguard arriving after the drowning.",
    scores: [4, 4, 3, 4, 4],
  },
];

function weighted(c: Candidate): number {
  return c.scores.reduce((sum, s, i) => sum + s * WEIGHTS[i], 0);
}

function pick(): Candidate {
  let best = CANDIDATES[0];
  for (const c of CANDIDATES.slice(1)) {
    const a = weighted(c);
    const b = weighted(best);
    if (a > b || (a === b && c.text.length < best.text.length)) best = c;
  }
  return best;
}

const winner = pick();
const outDir = process.env.OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), winner.text + "\n", "utf8");
console.log(`Winner (${weighted(winner)}/75, ${winner.text.length} chars)`);
console.log(winner.text);
