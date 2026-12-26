import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import test from "node:test";
import { collections } from "../public/assets/bouquet-collections.js";
import { c as catalog, e as createCard, f as encodeCard, r as decodeCard } from "../public/assets/letter-DuQM44GY.js";
import { a as pickStems, c as getHolder, h as hasArtwork } from "../public/assets/Stage-CFQ_uLXA.js";
import { arrangeBouquet } from "../public/assets/wrapped-bouquet.js";

test("collections have distinct previews and wraps", async () => {
  assert.ok(collections.length >= 5 && collections.length <= 7);
  assert.equal(new Set(collections.map(item => item.holder)).size, collections.length);
  assert.equal(new Set(collections.map(item => item.id)).size, collections.length);
  for (const { id } of collections) {
    await access(new URL(`../public/assets/bouquet-${id}.webp`, import.meta.url));
  }
});

for (const { title, stems, holder, seed, greenery } of collections) {
  test(`${title} has 15–20 editable flowers and survives sharing`, () => {
    assert.ok(stems.length >= 15 && stems.length <= 20);
    const wrap = getHolder(holder);
    assert.equal(wrap.id, holder);
    assert.equal(wrap.kind, "wrap");
    for (const key of stems) {
      const product = catalog.products.find(item => item.key === key);
      assert.ok(product && hasArtwork(product, "photo"), key);
      assert.ok(["focal", "secondary"].includes(product.role), key);
    }
    const picks = stems.map((product, i) => ({ product, uid: i + 1 }));
    const flowers = pickStems(catalog, { picks, seed, autoGreenery: greenery, theme: "photo", wrap: holder });
    const { placements } = arrangeBouquet(flowers, seed, wrap);
    assert.deepEqual(new Set(placements.filter(p => p.uid > 0).map(p => p.uid)), new Set(picks.map(p => p.uid)));
    const card = { ...createCard(), stems, holder, seed, greenery };
    assert.deepEqual(decodeCard(encodeCard(card)), card);
  });
}
