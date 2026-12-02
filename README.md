# Movie Reviews

Group review site for MTM6407.

- Topic: Movie reviews
- Headless CMS: Strapi
- Frontend: Vue 3, Vite and Vue Router

## Run locally

Use Node.js 22.18+ or 24.12+.

```sh
npm ci
npm run dev
```

To check the production build:

```sh
npm run build
npm run preview
```

## Rishabh's part — Member 2

Frontend project setup, site navigation, homepage, movie listing, shared movie cards and responsive styling.

The pages currently use 10 sample movies in `src/sampleMovies.js`. These are layout fixtures, not Mo's Strapi data. The sample excerpts and scores can be replaced when the team shares the real content.

API integration, search, individual review pages, loading/error handling and deployment belong to Member 3. Notes for that work are in [HANDOFF.md](HANDOFF.md).

Work on separate branches and open pull requests before combining changes.
