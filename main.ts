// Writes a houseplant's one-line caretaker review to entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, "Caretaker review: the watering can visits on rumors, the good window goes to the fern, and I leaned into the hallway bulb and called it a strategy.");
