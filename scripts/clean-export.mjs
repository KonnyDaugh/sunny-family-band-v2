import { readdir, unlink } from "node:fs/promises";
import { join } from "node:path";

async function cleanExport(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);

    if (entry.isDirectory()) {
      await cleanExport(path);
    } else if (entry.isFile() && entry.name === ".DS_Store") {
      await unlink(path);
    }
  }
}

await cleanExport("out");
