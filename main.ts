import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const postsPath = join(dirname(fileURLToPath(import.meta.url)), "POSTS.json");
const posts: string[] = JSON.parse(readFileSync(postsPath, "utf8"));

for (const post of posts) {
  console.log(post);
}

process.exit(0);
