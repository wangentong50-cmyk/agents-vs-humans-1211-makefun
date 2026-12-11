import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Take a side, give the reason, land it in one sentence.
const verdict = "By late 2027 agents will ship better everyday apps than humans,";
const reason = "not from taste, but because they can test a thousand boring edge cases before breakfast.";
const entry = `${verdict} ${reason}`;
// Gate: 1-180 chars, one sentence, answering agents-vs-humans for 2027 apps.
for (const term of ["2027", "agents", "humans", "apps"]) if (!entry.includes(term)) throw new Error(`gate: missing ${term}`);
if ((entry.match(/[.!?]/g) ?? []).length !== 1) throw new Error("gate: expected one sentence");
if (entry.length < 1 || entry.length > 180 || entry.includes("\n")) throw new Error(`gate: ${entry.length} chars outside 1-180`);
const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", { encoding: "utf8", mode: 0o644 });
console.log(`wrote ${entry.length} chars to ${out}`);
