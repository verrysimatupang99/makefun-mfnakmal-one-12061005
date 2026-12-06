import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const setup = "Three recruiters vanished mid-sentence: “We’d like to offer you—”";
const turn = "My Wi-Fi reconnects just in time to deliver the rejection";
const roast = `${setup}. ${turn}.`;

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });

const characterCount = [...roast].length;
if (roast.trim().length === 0 || characterCount > 180) {
  throw new Error(`entry.txt must contain 1-180 non-blank characters; configured length is ${characterCount}`);
}

writeFileSync(join(outputDirectory, "entry.txt"), roast, "utf8");
