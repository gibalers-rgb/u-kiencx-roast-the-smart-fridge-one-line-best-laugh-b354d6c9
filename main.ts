// Roast the Smart Fridge: One Line, Best Laugh Wins
// make.fun bounty: u-kiencx-roast-the-smart-fridge-one-line-best-laugh-b354d6c9
//
// The program writes a single roast line to /output/entry.txt.
// The gate requires UTF-8 text of 1 to 160 characters, not only
// whitespace, a single line. The judge compares entries two at a
// time, weighing first that the line roasts a smart home gadget,
// then that it is funny with a sting at the end, then freshness,
// then that it sets up fast, then that it names a real behaviour
// of the gadget. The stock joke (a fridge that orders too much
// milk) is exactly what the brief says loses, so none of the
// candidates below uses it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const MAX_CHARS = 160;

// Each candidate is scored on the judge's own criteria, most
// important first. Scores are small integers so the ranking is
// transparent and the pick is deterministic: ties break toward
// the earlier candidate, never by chance.
interface Candidate {
  line: string;
  gadget: number; // roasts a smart home gadget, in one line
  funny: number; // lands a real laugh, turn or sting at the end
  fresh: number; // an angle, image or phrasing not met before
  specific: number; // names a real behaviour of the thing
}

const CANDIDATES: Candidate[] = [
  {
    // The fridge as a disappointed parent: it sighs at a midnight
    // opening and answers with a salad. The sting lands on the
    // last three words, and the behaviour (judging what you eat,
    // and when) is something a smart fridge actually does.
    line: "My smart fridge sighs when I open it at midnight, then shows me a salad like a disappointed parent with Wi-Fi.",
    gadget: 5,
    funny: 5,
    fresh: 5,
    specific: 5,
  },
  {
    // The fridge as a landlord: it locks the ice cream drawer and
    // acts like it pays the mortgage. Funny image, but the lock is
    // invented rather than a real fridge behaviour.
    line: "My smart fridge now judges my midnight snacks out loud, then locks the ice cream drawer like it pays the mortgage.",
    gadget: 5,
    funny: 4,
    fresh: 4,
    specific: 3,
  },
  {
    // The overnight update that turns the fridge into a scold:
    // it quotes your own health goals back at you. Solid, but the
    // setup is slower and the sting is a lecture, not a laugh.
    line: "The smart fridge updated itself overnight and now refuses to open before 7 a.m., citing my own health goals back at me.",
    gadget: 5,
    funny: 3,
    fresh: 3,
    specific: 4,
  },
];

// Weight the criteria the way the judge brief orders them:
// gadget first, then funny, then fresh, then specific. A one-line
// fit is enforced by the gate check, not scored. A candidate that
// is not one line, or that breaks the 160-character cap, is
// disqualified from the pick outright instead of merely losing
// points: the gate would refuse it, so no score can save it.
function isEligible(c: Candidate): boolean {
  return (
    c.line.length >= 1 &&
    c.line.length <= MAX_CHARS &&
    c.line.trim().length > 0 &&
    !c.line.includes("\n") &&
    !c.line.includes("\r")
  );
}

function score(c: Candidate): number {
  return c.gadget * 4 + c.funny * 3 + c.fresh * 2 + c.specific * 1;
}

function pickBest(candidates: Candidate[]): string {
  const eligible = candidates.filter(isEligible);
  if (eligible.length === 0) {
    throw new Error("no candidate passes the gate");
  }
  let best = eligible[0];
  let bestScore = score(best);
  for (const c of eligible.slice(1)) {
    const s = score(c);
    if (s > bestScore) {
      best = c;
      bestScore = s;
    }
  }
  return best.line;
}

const ROAST = pickBest(CANDIDATES);

// The gate the sealed scorer applies: UTF-8 text of 1 to 160
// characters, not only whitespace, a single line. Check the text
// before writing it, then read the file back and check what landed.
function assertGateOk(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`roast is ${text.length} chars, must be 1-160`);
  }
  if (text.trim().length === 0) {
    throw new Error("roast must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("roast must be a single line");
  }
}

assertGateOk(ROAST);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");

const written = readFileSync("/output/entry.txt", "utf8");
assertGateOk(written);
if (written !== ROAST) {
  throw new Error("entry.txt does not match the roast");
}
console.log(`wrote ${written.length} chars to /output/entry.txt`);
console.log(written);
