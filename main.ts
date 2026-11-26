// Rename the Planet — entry program.
// Writes the entry line to /output/entry.txt only, with no trailing newline.
// The line is 58 characters: one planet, one new name, one why.
import { mkdirSync, writeFileSync } from "node:fs";

// Venus spins once every 243 Earth days but orbits the Sun in 225 —
// a single day there outlasts its whole year, hence the new name.
const ENTRY_LINE = 'Rename Venus "Overtime" — its day is longer than its year.';

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY_LINE, "utf8");
