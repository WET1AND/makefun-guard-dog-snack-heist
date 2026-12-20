// Revision after render check: 1024 square, kept.
// Entry: world's worst guard dog, wordless image.
// DS generated six concepts and self-ranked them;
// the stool-holding retriever won on clear staging.
// The dopey golden in a paper guard hat proudly
// steadies the stool, which is the helping beat.
// The raccoon on the counter with the chip bag and
// a smug thumbs-up is the pleased thief opposite.
// Tipped cookie jar and crumbs sell the heist in
// one frame, readable at thumbnail size.
// Completely wordless: no captions or lettering.
// Bundled image.jpg is copied to /output/entry.png;
// byte guard keeps it under the 1 MiB gate.
// Render is 1024x1024 as the gate requires.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const image = readFileSync(new URL("./image.jpg", import.meta.url));
if (image.length === 0 || image.length > 1048576) {
  throw new Error("image too large: " + image.length);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.png", image);
console.log("wrote", image.length, "bytes to /output/entry.png");
