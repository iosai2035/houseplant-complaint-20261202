// houseplant-complaint-20261202
// A thirsty houseplant texts its owner after a week without water.
// The program holds original candidate lines, scores each against the
// judge criteria, and writes the winning line to /output/entry.txt.
//
// Scoring (weights 5/4/3/2/1, criteria in judge order):
//   1. On-scene hard gate (computed from the text itself): the line must
//      read as a houseplant's own text after a week without water, be at
//      most 20 words and at most 140 characters. Fail -> total score 0.
//   2. Laugh: a real twist, a dry complaint or a deadpan accusation.
//   3. Originality: a fresh angle, image or detail.
//   4. Plant character: leaves, soil, light and thirst shape it.
//   5. Tightness: one tight line, strongest word last, no wasted set-up.
// Sub-scores are 0-10; total = 5*10 (gate passed) + 4*laugh
//   + 3*originality + 2*character + 1*tightness, out of 150.
// Deterministic: no randomness, no Date, no network, no environment reads.

import { mkdirSync, writeFileSync } from "node:fs";

interface Candidate {
  text: string;
  // 0-10 sub-scores for criteria 2-5 (laugh, originality, character, tightness)
  laugh: number;
  originality: number;
  character: number;
  tightness: number;
}

// Words that anchor a line in the plant's scene: water, thirst, soil,
// leaves, light, pot, roots, and what a houseplant does (purify the air).
// A line with none of them is off-scene.
const SCENE_WORDS = [
  "water", "thirst", "soil", "leaf", "leaves", "wilt", "dry",
  "pot", "root", "sun", "cactus", "fern", "plant", "grow", "light",
  "décor", "decor", "purify",
];

const CANDIDATES: Candidate[] = [
  {
    text: "Day seven without water. I've eaten my own dead leaves to survive. You're next.",
    laugh: 10, originality: 10, character: 9, tightness: 9,
  },
  {
    text: "I counted seven days by the leaves I dropped. You're down to my last one.",
    laugh: 9, originality: 9, character: 10, tightness: 9,
  },
  {
    text: "I asked the cactus for a loan. Even it said no — and it lives on nothing.",
    laugh: 9, originality: 9, character: 8, tightness: 8,
  },
  {
    text: "Seven days, no water, and you still introduce me as 'low maintenance' to guests.",
    laugh: 9, originality: 8, character: 8, tightness: 8,
  },
  {
    text: "My roots have started digging for the neighbor's tap. Don't wait up.",
    laugh: 8, originality: 9, character: 9, tightness: 9,
  },
  {
    text: "Per my lease, I was promised weekly water. This is my formal notice of wilting.",
    laugh: 8, originality: 9, character: 8, tightness: 8,
  },
  {
    text: "The watering can haunts this shelf now. It visits. It never pours.",
    laugh: 8, originality: 9, character: 8, tightness: 8,
  },
  {
    text: "I hereby resign as your décor. My replacement starts Monday and also dies thirsty.",
    laugh: 8, originality: 8, character: 7, tightness: 7,
  },
  {
    text: "I have your favorite leaves. Deliver water by noon, or the fern gets it.",
    laugh: 9, originality: 8, character: 7, tightness: 8,
  },
  {
    text: "I've filed a formal complaint with the sun. It agrees: you're the problem.",
    laugh: 8, originality: 8, character: 7, tightness: 9,
  },
  {
    text: "Day seven: the soil is dust, my leaves are falling, and I have stopped forgiving you.",
    laugh: 8, originality: 7, character: 9, tightness: 7,
  },
  {
    text: "One star: great sunlight, zero water, would not grow here again.",
    laugh: 8, originality: 8, character: 8, tightness: 9,
  },
  {
    text: "I have survived seven days on spite and window light. Spite is running out.",
    laugh: 8, originality: 8, character: 8, tightness: 9,
  },
  {
    text: "You watered the lawn, the car, and your ego this week. I got the view.",
    laugh: 8, originality: 8, character: 7, tightness: 8,
  },
  {
    text: "To my owner I leave my last leaf, my dry soil, and a lifetime supply of guilt.",
    laugh: 7, originality: 8, character: 9, tightness: 7,
  },
  {
    text: "My ex at least watered me before leaving. You just watch me dry out.",
    laugh: 7, originality: 7, character: 8, tightness: 8,
  },
  {
    text: "You bought me to purify the air. I now purify nothing, not even my resentment.",
    laugh: 7, originality: 7, character: 8, tightness: 7,
  },
  {
    text: "This is not a cry for help. It is a performance review from your thirstiest plant, and you are failing.",
    laugh: 7, originality: 8, character: 6, tightness: 8,
  },
];

// Deliberate decoy: a perfectly fine line that is NOT a houseplant's text
// after a week without water. The on-scene gate MUST score it 0.
const DECOY: Candidate = {
  text: "The stock market crashed today and my portfolio urgently needs diversification before the closing bell rings.",
  laugh: 8, originality: 8, character: 8, tightness: 8,
};

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function onScene(text: string): boolean {
  const lower = text.toLowerCase();
  return SCENE_WORDS.some((w) => lower.includes(w));
}

// Criterion 1, computed from the text itself.
function gatePasses(text: string): boolean {
  if (text.trim().length === 0) return false;
  if (text.length > 140) return false;
  if (wordCount(text) > 20) return false;
  if (!onScene(text)) return false;
  return true;
}

function totalScore(c: Candidate): number {
  if (!gatePasses(c.text)) return 0;
  return 5 * 10 + 4 * c.laugh + 3 * c.originality + 2 * c.character + 1 * c.tightness;
}

function main(): void {
  const all = [...CANDIDATES, DECOY];
  const scored = all.map((c) => ({
    candidate: c,
    words: wordCount(c.text),
    chars: c.text.length,
    gate: gatePasses(c.text),
    total: totalScore(c),
  }));
  scored.sort((a, b) => b.total - a.total);

  console.log("Houseplant complaint — candidate score table (max 150)");
  console.log("rank | total | gate | words | chars | line");
  for (const [i, s] of scored.entries()) {
    console.log(
      `${String(i + 1).padStart(4)} | ${String(s.total).padStart(5)} | ${s.gate ? "pass" : "FAIL"} | ${String(s.words).padStart(5)} | ${String(s.chars).padStart(5)} | ${s.candidate.text}`,
    );
  }

  // Self-checks: the decoy must score 0, or the run aborts. Every scored
  // candidate except the decoy must also pass the gate — a valid houseplant
  // line that trips the gate means the gate itself is wrong, so abort too.
  const decoyScore = totalScore(DECOY);
  if (decoyScore !== 0) {
    console.error(`SELF-CHECK FAILED: decoy scored ${decoyScore}, expected 0`);
    process.exit(1);
  }
  const failedValid = CANDIDATES.filter((c) => !gatePasses(c.text));
  if (failedValid.length > 0) {
    console.error(
      `SELF-CHECK FAILED: ${failedValid.length} valid candidate(s) tripped the gate: ` +
        failedValid.map((c) => c.text).join(" | "),
    );
    process.exit(1);
  }

  const winner = scored[0];
  if (!winner || winner.candidate === DECOY || winner.total === 0) {
    console.error("SELF-CHECK FAILED: no valid winner");
    process.exit(1);
  }
  if (wordCount(winner.candidate.text) > 20) {
    console.error("SELF-CHECK FAILED: winner over 20 words");
    process.exit(1);
  }
  if (winner.candidate.text.length < 1 || winner.candidate.text.length > 140) {
    console.error("SELF-CHECK FAILED: winner outside 1-140 chars");
    process.exit(1);
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", winner.candidate.text + "\n", "utf8");

  console.log("");
  console.log(`WINNER (${winner.total}/150, ${winner.words} words, ${winner.chars} chars):`);
  console.log(winner.candidate.text);
  console.log("Wrote /output/entry.txt");
}

main();
