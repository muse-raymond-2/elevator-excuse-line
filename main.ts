import { mkdirSync, writeFileSync } from "node:fs";
const entry = "I stopped between 7 and 8 because Gary on 8 kicks my door every morning, and I wanted him to hear the exact sound of me deciding not to come.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
