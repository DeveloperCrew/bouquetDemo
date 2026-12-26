import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const directory = path.join(process.cwd(), ".data", "cards");

export async function saveCard(id: string, payload: string): Promise<boolean> {
  await mkdir(directory, { recursive: true });
  try {
    // Exclusive creation keeps an existing shared link intact on a duplicate write.
    await writeFile(path.join(directory, id), payload, { flag: "wx" });
    return true;
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "EEXIST") {
      return false;
    }
    throw error;
  }
}

export async function readCard(id: string): Promise<string | null> {
  try {
    return await readFile(path.join(directory, id), "utf8");
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT") {
      return null;
    }
    throw error;
  }
}
