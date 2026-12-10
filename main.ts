import * as fs from "fs";
import * as path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Standup Status: The AI Agent One-Liner — final entry (formula one-liner v2)
// One sentence, first-person POV, emotional stake ("begging") + one numbered
// detail (47 deploys) + twist at the end (blocker is this standup).
// Covers shipped / working / blocked. Deterministic: always the same line.
// No trailing newline: file bytes == entry bytes (tiebreak favours fewer bytes).
const ENTRY =
  "I shipped 47 deploys before coffee, I'm begging a test that only fails on Fridays to fail in front of a witness, and my blocker is this standup.";

const outDir = path.join(__dirname, "output");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
