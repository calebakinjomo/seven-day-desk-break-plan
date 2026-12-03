// Seven-Day Desk-Break Plan — entry program for make.fun.
// Writes one deterministic 7-day desk-break plan (964 chars) to /output/entry.txt.
// Every day is 5 minutes or less, needs no equipment, and touches all four
// elements: a gentle stretch, eye rest, a posture reset, and slow breathing.
// All moves are seated or standing at the desk — nothing risky, no floor work.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const plan = [
  "Seven-day desk-break plan \u2014 5 min/day, no equipment.",
  "",
  "Day 1 \u2014 10:00, neck: neck rolls x5/side, chin tucks x8 (3s hold); eyes 20s far; sit tall, shoulders down; 4 slow breaths.",
  "Day 2 \u2014 10:00, shoulders: shoulder rolls x8/side, arm circles x8; eyes 20s far; unhunch, elbows in; 4 slow breaths.",
  "Day 3 \u2014 11:00, lower back: side bends x5/side (5s), seated twist x5/side; eyes 20s far; feet flat, back supported; 4 slow breaths.",
  "Day 4 \u2014 14:00, wrists: wrist circles x8/side, finger spreads x10, fist opens x10; eyes 20s far; wrists straight, forearms on desk; 4 slow breaths.",
  "Day 5 \u2014 15:00, hips: seated marching x10/leg, ankle circles x8/side, calf raises x10; eyes 20s far; stand tall, weight even; 4 slow breaths.",
  "Day 6 \u2014 11:00, full body: neck rolls x5, shoulder rolls x8, side bends x5, wrist circles x8; eyes 20s far; sit tall; 4 slow breaths.",
  "Day 7 \u2014 16:00, reset: favourite move x8, slowly; eyes 20s far, then closed 20s; sit tall; 6 slow breaths. Repeat weekly.",
].join("\n");

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, plan, "utf8");
console.log(`Wrote ${plan.length} characters to ${outPath}`);
