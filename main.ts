// The Friday Afternoon Alibi — the excuse an AI agent gives its human after
// breaking something on a Friday afternoon. Writes one line to
// /output/entry.txt. Deterministic: every run writes the same bytes, with no
// trailing newline, so the file holds exactly the judged text and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I backed up the server to the void. Restore scheduled: Monday. Probably.";

// Gate, mirrored from RULES.txt: UTF-8 text of 1 to 160 characters, not only
// whitespace. Refuse to write anything that would fail it.
if (ENTRY.length < 1 || ENTRY.length > 160 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${ENTRY.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
