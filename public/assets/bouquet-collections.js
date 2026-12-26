// Each recipe uses the same product keys, paper and seed as a shared card.
export const collections = [
  {
    id: "love", title: "With love", holder: "wrap_burgundy", seed: 217,
    tint: "#f5e3e2",
    flowers: { "rose:red": 6, "peony:pink": 4, "dahlia:burgundy": 3, "gardenrose:blush": 5 },
  },
  {
    id: "birthday", title: "Happy birthday", holder: "wrap_butter", seed: 810,
    tint: "#fbefd9",
    flowers: { "sunflower:yellow": 4, "dahlia:peach": 4, "ranunculus:orange": 5, "daisy:white": 4 },
  },
  {
    id: "thanks", title: "Thank you", holder: "wrap_lilac", seed: 612,
    tint: "#ede7f4",
    flowers: { "rose:lilac": 5, "lisianthus:purple": 4, "sweetpea:lilac": 3, "ranunculus:white": 4 },
  },
  {
    id: "thinking", title: "Thinking of you", holder: "wrap_sage", seed: 143,
    tint: "#e6eeea",
    flowers: { "hydrangea:blue": 3, "anemone:white": 4, "rose:white": 4, "delphinium:blue": 4 },
  },
  {
    id: "because", title: "Just because", holder: "wrap_blush", seed: 528,
    tint: "#fae9e0",
    flowers: { "peony:coral": 4, "cosmos:pink": 4, "tulip:pink": 4, "rose:peach": 4, "ranunculus:white": 3 },
  },
  {
    id: "congrats", title: "Congratulations", holder: "wrap_ivory", seed: 919,
    tint: "#eee9dc",
    flowers: { "peony:white": 5, "orchid:white": 3, "gardenrose:blush": 5, "ranunculus:yellow": 4, "viburnum:green": 3 },
  },
].map(({ flowers, ...recipe }) => ({
  ...recipe,
  greenery: true,
  stems: Object.entries(flowers).flatMap(([key, count]) => Array(count).fill(key)),
}));
