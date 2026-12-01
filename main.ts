import * as fs from "node:fs";

const line: string =
  "Faster than a blink, cheaper than a cent: Solana settles in 0.4 seconds, on one network for everyone, everywhere.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line, "utf8");
