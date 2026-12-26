# Sozoq flower cards

The original flower editor and recipient view run inside a Next.js page.
Run npm ci and npm run dev with Node.js 24, then open http://localhost:3000.

## Project structure

- app/layout.tsx loads the original stylesheet and defines Sozoq metadata.
- components/CardsApp.tsx provides the mount point and loads the original module.
- public/assets/ contains the compiled UI with Sozoq labels. Its original component
  source is unavailable. Keep the stylesheet, module dependencies and fonts together.
- public/containers/ and public/stems/ supply the bouquet artwork.
- app/cards/sealed/ validates requests and stores encrypted cards on disk.
- tests/ checks the storage protocol with temporary files.

The editor is available at / and /cards. The recipient view uses /cards/[code].
New bouquets start in blush paper. Use Wrap to choose another finish.
Collections offers six editable arrangements by occasion. Choosing one replaces
the flowers and paper together, and Undo restores the previous arrangement.
Recipes live in `public/assets/bouquet-collections.js`. Keep each matching
`bouquet-<id>.webp` preview in sync with its recipe using the stage's still renderer.
Keep the vase artwork available for previously shared cards.
Keep the entire URL, including its fragment, when sharing a link.
The supplied Bunchy export provided the interface and assets. Confirm redistribution
rights before publishing.

## Checks and deployment

- `npm test` checks wrap assets, shared card formats, the endpoint and disk storage.
- `npm run typecheck` generates Next.js route types and checks TypeScript.
- `npm run build` creates a production build. Run `npm start` to serve it.

Use HTTPS in production for Web Crypto. Set `SITE_URL` to the public origin before building so social preview images
use the deployed domain. It defaults to `http://localhost:3000`.

Use a Node.js server with persistent, writable storage at `.data/cards/`.
Preserve this directory across deployments so existing links keep working.
The decryption key stays in the URL fragment and is handled by the browser.
