import { copyFileSync, mkdirSync } from "node:fs";

// makefun anchor 0107b94e864f34879e759e189897abe32eb52620 round 1
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
copyFileSync(new URL("./entry.txt", import.meta.url), `${out}/entry.txt`);
