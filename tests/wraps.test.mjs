import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import test from "node:test";
import {
  c as catalog,
  e as createCard,
  f as encodeCard,
  r as decodeCard,
} from "../public/assets/letter-DuQM44GY.js";
import { a as pickStems, b as arrange, c as getHolder } from "../public/assets/Stage-CFQ_uLXA.js";
import { arrangeBouquet, frameFlowers } from "../public/assets/wrapped-bouquet.js";

function peonies(count, holder) {
  return pickStems(catalog, {
    picks: Array.from({ length: count }, (_, i) => ({ product: "peony:pink", uid: i + 1 })),
    theme: "photo", autoGreenery: true, seed: 4242, wrap: holder.id,
  });
}

test("small wraps and legacy vase arrangements keep their original sizing", () => {
  for (const [id, count] of [["wrap_blush", 5], ["vase_oxblood", 25]]) {
    const holder = getHolder(id);
    const stems = peonies(count, holder);
    assert.deepEqual(arrangeBouquet(stems, 4242, holder), arrange(stems, 4242, holder));
  }
});

test("a full wrap has larger blooms and preserves every selectable stem", () => {
  for (const { id } of catalog.wraps) {
    const holder = getHolder(id);
    const stems = peonies(25, holder);
    const before = arrange(stems, 4242, holder);
    const after = arrangeBouquet(stems, 4242, holder);
    assert.ok(after.geometry.radius < before.geometry.radius);
    assert.deepEqual(after.placements.map(p => p.uid), before.placements.map(p => p.uid));
    after.placements.forEach((stem, index) => {
      assert.ok([stem.x, stem.y, stem.baseX, stem.baseY, stem.rotation].every(Number.isFinite));
      if (stem.uid > 0) assert.ok(stem.scale > before.placements[index].scale);
    });
  }
});

test("new bouquets start in blush paper and honor a selected wrap", () => {
  assert.equal(createCard().holder, "wrap_blush");
  assert.equal(createCard({ picks: [], wrap: "wrap_kraft" }).holder, "wrap_kraft");
});

test("mobile picker frames the blooms above the ribbon at both phone heights", () => {
  const container = getHolder("wrap_blush");
  const scene = { ...arrangeBouquet(peonies(25, container), 4242, container), container };
  // Measured silhouette of the full 25-peony bouquet including the ribbon.
  const bounds = { x: -0.76, floor: 488, w: 1202, h: 2081 };
  for (const size of [{ w: 393, h: 492 }, { w: 360, h: 300 }]) {
    const frame = frameFlowers(bounds, size, scene);
    assert.ok(frame.y0 < bounds.floor - bounds.h * 0.94);
    assert.ok(frame.y1 < 0);
    assert.ok(frame.y1 - frame.y0 < bounds.h * 0.8);
    for (const stem of scene.placements.filter(p => p.uid > 0)) {
      assert.ok(stem.x > frame.x0 && stem.x < frame.x1);
      assert.ok(stem.y > frame.y0 && stem.y < frame.y1);
    }
  }
});

test("removing a flower and reopening the card preserves bloom size and angle", () => {
  const wrap = getHolder("wrap_blush");
  const stems = peonies(15, wrap);
  const edited = stems.map(stem => stem.uid > 4 ? { ...stem, uid: stem.uid + 1 } : stem);
  const layout = input => arrangeBouquet(input, 4242, wrap).placements
    .map(({ x, y, scale, rotation }) => [x, y, scale, rotation]);
  assert.deepEqual(layout(edited), layout(stems));
});

test("every wrap has both artwork layers and survives sharing", async () => {
  assert.equal(catalog.wraps.length, 10);
  for (const { id } of catalog.wraps) {
    const wrap = getHolder(id);
    assert.equal(wrap.kind, "wrap");
    for (const layer of [wrap.front, wrap.back]) {
      await access(new URL("../public/" + layer, import.meta.url));
    }
    const card = { ...createCard(), holder: id, stems: ["peony:coral", "rose:pink"] };
    assert.deepEqual(decodeCard(encodeCard(card)), card);
  }
});

test("previously sent vase cards retain their original holder", () => {
  const card = { ...createCard(), holder: "vase_oxblood", stems: ["rose:blush"] };
  assert.deepEqual(decodeCard(encodeCard(card)), card);
});
