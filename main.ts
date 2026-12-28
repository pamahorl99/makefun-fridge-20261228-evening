// Angle: the fridge is not complaining about generic spoiled food, but about
// being blamed for the smell of the owner's abandoned meal-prep plan. The
// labelled "Monday rice" surviving to Thursday is the specific, human detail,
// and the punchline lands at the end: the ambitions died in the fridge.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You labelled that takeaway tub 'Monday rice', it's Thursday, and somehow I'm the one getting side-eyed for smelling like your meal-prep ambitions died in here.";

if (line.trim() !== line || line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry must be one trimmed line with no line breaks");
}
const count = [...line].length;
if (count < 1 || count > 280) {
  throw new Error(`Entry must be 1-280 characters, got ${count}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
console.log(`Characters: ${count}`);
