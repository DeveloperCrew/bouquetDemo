import { u as h, A as useRef, S as Fragment } from "./hooks.module-DqNaLl9i.js";
import { c as catalog } from "./letter-DuQM44GY.js";
import { collections } from "./bouquet-collections.js";

const wrapNames = new Map(catalog.wraps.map(({ id, name }) => [id, name]));

function FlowerIcon() {
  return h("svg", {
    width: 18, height: 18, viewBox: "0 0 24 24", fill: "none",
    stroke: "currentColor", "stroke-width": 1.6, "aria-hidden": "true",
    children: [
      h("circle", { cx: 12, cy: 12, r: 3 }),
      ...Array.from({ length: 6 }, (_, index) => h("path", {
        d: "M10.5 9.4C4.5 0 19.5 0 13.5 9.4",
        transform: `rotate(${index * 60} 12 12)`,
      })),
    ],
  });
}

export function CollectionPicker({ onChoose, hasFlowers }) {
  const dialog = useRef(null);
  const close = () => dialog.current.close();
  return h(Fragment, {
    children: [
      h("button", {
        class: "collection-toggle", "aria-haspopup": "dialog",
        onClick: () => {
          dialog.current.showModal();
          dialog.current.scrollTop = 0;
        },
        children: [h(FlowerIcon, {}), "Collections"],
      }),
      h("dialog", {
        ref: dialog, class: "collection-menu", "aria-labelledby": "collection-title",
        onClick: event => { if (event.target === dialog.current) close(); },
        children: [
          h("div", { class: "row", children: [
            h("h2", { id: "collection-title", children: "Bouquet collections" }),
            h("button", { class: "dismiss", "aria-label": "Close", onClick: close, children: "×" }),
          ] }),
          h("p", { children: hasFlowers
            ? "Choose a bouquet to replace yours. You can undo this."
            : "Pick one for the occasion, then make it yours." }),
          h("div", {
            class: "collection-grid",
            children: collections.map(recipe => h("button", {
              onClick: () => { close(); onChoose(recipe); },
              children: [
                h("span", { style: { backgroundColor: recipe.tint }, children:
                  h("img", { src: `/assets/bouquet-${recipe.id}.webp`, alt: "", loading: "lazy" }),
                }),
                h("strong", { children: recipe.title }),
                h("small", { children: `${recipe.stems.length} flowers · ${wrapNames.get(recipe.holder)}` }),
              ],
            }, recipe.id)),
          }),
        ],
      }),
    ],
  });
}
