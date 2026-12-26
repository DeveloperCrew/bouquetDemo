import { readCard, saveCard } from "./card-store.ts";

// The client sends a 64-character ID and, for writes, a fixed-size encrypted payload.
const WRITE = /^write:([0-9a-f]{64})([A-Za-z0-9+/]{6704})$/;
const READ = /^read:([0-9a-f]{64})$/;

export async function POST(request: Request): Promise<Response> {
  const body = await request.text();

  const write = WRITE.exec(body);
  if (write) {
    const [, id, payload] = write;
    const created = await saveCard(id, payload);
    return new Response(null, { status: created ? 201 : 409 });
  }

  const read = READ.exec(body);
  if (!read) return new Response(null, { status: 400 });

  const payload = await readCard(read[1]);
  return new Response(payload, {
    status: payload === null ? 404 : 200,
    headers: { "Cache-Control": "no-store" },
  });
}
