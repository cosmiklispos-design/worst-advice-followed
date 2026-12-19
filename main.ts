import { existsSync, mkdirSync, writeFileSync } from "node:fs";

const entry =
  "'Fake it till you make it,' said my barber — I nodded through the whole haircut and wore a hat at my own wedding.";

if (!existsSync("/output")) {
  mkdirSync("/output", { recursive: true });
}
const outputPath = "/output/entry.txt";
writeFileSync(outputPath, entry, "utf8");
console.log(`wrote ${outputPath} (${[...entry].length} characters)`);
