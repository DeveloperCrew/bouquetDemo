import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, test } from "node:test";

// Import the handler in a temporary working directory so tests never use real cards.
const project = process.cwd();
const sandbox = await mkdtemp(path.join(tmpdir(), "flowers-test-"));
after(async () => {
  process.chdir(project);
  await rm(sandbox, { recursive: true, force: true });
});
process.chdir(sandbox);
const { POST } = await import("../app/cards/sealed/route.ts");

function post(body) {
  return POST(new Request("http://localhost/cards/sealed", { method: "POST", body }));
}

const id = "a".repeat(64);
const payload = "A+/B".repeat(1676);

test("a duplicate cannot overwrite a shared card", async () => {
  assert.equal((await post(`write:${id}${payload}`)).status, 201);
  assert.equal((await post(`write:${id}${"B".repeat(6704)}`)).status, 409);

  const response = await post(`read:${id}`);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.equal(await response.text(), payload);
});

test("a missing card returns 404", async () => {
  assert.equal((await post("read:" + "b".repeat(64))).status, 404);
});

test("malformed requests return 400", async () => {
  for (const body of [
    "",
    `unknown:${id}`,
    "read:short",
    "read:" + "z".repeat(64),
    `write:${id}${payload.slice(1)}`,
    `write:${id}${payload}A`,
    `write:${id}!${payload.slice(1)}`,
  ]) {
    assert.equal((await post(body)).status, 400);
  }
});

test("unexpected disk errors propagate to Next.js", async () => {
  const directoryId = "c".repeat(64);
  await mkdir(path.join(".data", "cards", directoryId), { recursive: true });
  await assert.rejects(post(`read:${directoryId}`), { code: "EISDIR" });
});
