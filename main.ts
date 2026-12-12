// Your Dog's One-Line Yelp Review of Living With You
// One line, at most 199 characters, from the dog's point of view.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "4 stars. He leaves every morning and comes back smelling of other people's lunches, then narrates his whole day to me like I asked. Rent is one belly rub. I've decided to keep him.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
