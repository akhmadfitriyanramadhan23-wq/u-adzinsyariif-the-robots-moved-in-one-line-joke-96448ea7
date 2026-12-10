// The Robots Moved In: One-Line Joke Contest — one single-line joke about
// a robot vacuum taking over the morning clean. The joke is fixed below:
// one line, 189 characters, inside the gate's 1–240 characters.
import * as fs from "node:fs";

const joke =
  "Our Roomba has opinions now: it refuses the hallway ('bad energy'), herds the dog into the kitchen at 6 a.m., and billed us $40 for 'emotional labour' — then emailed the invoice to the dog.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", joke, "utf8");
