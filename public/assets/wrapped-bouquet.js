import { b as arrange, p as place } from "./Stage-CFQ_uLXA.js";

function isFlower(stem) {
  return stem.role === "focal" || stem.role === "secondary";
}

function paperScale(holder, radius) {
  return radius * holder.openingPerDomeRadius / (holder.openingRight - holder.openingLeft);
}

// The picker looks into the top of the wrap. Cards and downloads show the full ribbon.
// Coordinates are relative to the tie, with the flower heads above it (negative Y).
export function frameFlowers(bounds, size, scene) {
  const holder = scene.container;
  const unit = paperScale(holder, scene.geometry.radius);
  const paperWidth = (holder.right - holder.left) * unit;
  const lip = (holder.rimLowest - holder.binding[1]) * unit;
  const top = bounds.floor - bounds.h * 0.94;
  const width = Math.max(paperWidth * 1.09, bounds.w * 1.02);
  const aspect = Math.min(1.32, size.h / size.w);

  // Ease from full paper to close-up as the flower heads rise above the opening.
  const clamp = value => Math.min(1, Math.max(0, value));
  const sparse = clamp((0.76 - (lip - top) / paperWidth) / 0.30) * clamp((aspect - 0.9) / 0.3);
  const crop = lip - top + 0.25 * width;
  const height = Math.max(width * aspect, crop + sparse * (bounds.h * 1.06 - crop));
  const bottom = sparse * (bounds.floor + height * 0.05) - (1 - sparse) * 0.087 * paperWidth;
  const y0 = Math.min(top - 0.06 * height, bottom - height);
  return { x0: bounds.x - width / 2, x1: bounds.x + width / 2, y0, y1: y0 + height };
}

export function arrangeBouquet(stems, seed, holder) {
  const scene = arrange(stems, seed, holder);
  const flowers = stems.filter(isFlower);
  if (holder.kind !== "wrap" || flowers.length <= 5) return scene;

  // Use the pick order so removed stems and regenerated IDs don't change a shared card.
  const order = new Map(flowers.map((flower, i) => [flower.uid, i + 1]));
  const progress = Math.sqrt(Math.min(1, (flowers.length - 5) / 20));
  const { geometry, placements } = scene;
  const radius = geometry.radius * (1 - 0.215 * progress);
  const depth = holder.binding[1] - holder.rimLowest;
  const shift = paperScale(holder, geometry.radius - radius) * depth;
  const cy = geometry.cy + shift - geometry.radius * 0.055 * progress;

  const adjusted = placements.map(stem => {
    const flower = isFlower(stem);
    const variation = flower ? Math.sin(order.get(stem.uid) * 2.4 + seed) : 0;
    const x = stem.x * (1 + (flower ? 0.10 : -0.21) * progress);
    const y = cy + (stem.y - geometry.cy) * (1 + (flower ? 0.10 : -0.08) * progress);
    const scale = stem.scale * (flower ? 1 + progress * (0.37 + variation * 0.205) : 1);

    // Rotate towards the binding and recompute stem bases for tap detection and animation.
    const rotation = stem.rotation + Math.atan2(x, -y) - Math.atan2(stem.x, -stem.y);
    return {
      ...place(stem, x, y, scale, rotation, stem.z, stem.flip),
      bloomSpin: stem.bloomSpin,
    };
  });

  return { placements: adjusted, geometry: { ...geometry, radius, cy } };
}
