// Funniest Cat Voicemail Greeting
// Writes one cat voicemail greeting to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You've reached Miso. I'm asleep on your clean laundry. Leave a message, then open the tuna. I won't call back.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
