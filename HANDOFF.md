# Frontend handoff

Member 2's branch is `rishabh/frontend-structure-ui`.

## What is ready

- Vue 3 + Vite setup, with `npm ci`, `npm run dev`, `npm run build` and `npm run preview`.
- Shared header/footer, mobile menu and keyboard skip link.
- Home view and movie listing view.
- `MovieCard` and `MovieGrid` components.
- Responsive styles and a missing-poster fallback.
- Home and collection routes. Hash history avoids static-host rewrite requirements.

## Where to connect Strapi

`src/App.vue` supplies the movie array to the route views. Replace that sample data source with your API state. Both views and the shared cards receive their movies through props.

The sample data deliberately does not pretend to match Strapi's response. Mo has not shared that JSON yet. Map the actual response to this small display model once it arrives:

| Property | Type | Display |
| --- | --- | --- |
| `id` | string or number | Stable, unique card key |
| `title` | string | Movie title |
| `releaseYear` | number or string | Card year |
| `genres` | string array | Genre labels |
| `rating` | number or null | Score from 0 to 10; null hides the badge |
| `excerpt` | string | Short card summary |
| `posterUrl` | string | Local asset path or absolute HTTP(S) URL |
| `posterAlt` | string | Poster alternative text |
| `featured` | boolean | Chooses the home spotlight |
| `backdropUrl` | string | Spotlight background image |

## Individual reviews

Add your dynamic review route in `src/router.js` and a detail view in `src/views`. Pass a route resolver to `MovieGrid` when those pages are ready:

```vue
<MovieGrid
  :movies="filteredMovies"
  :review-to="movie => ({ name: 'review-detail', params: { id: movie.id } })"
/>
```

This example assumes you name your route `review-detail` and use an `id` parameter. Adapt it to the identifiers in Mo's API. Cards only show a review link when a working destination is supplied, so the current UI has no dummy review buttons.

## Remaining Member 3 work

Connect the REST API, add search, build detail routes/pages, handle request loading/error states, test the integrated frontend and deploy the final site. Replace the sample labels and copy once real content is connected. Loading and request error views have intentionally not been implemented in this branch.

If the final host needs a subdirectory, set `VITE_BASE_PATH` while building. Choose the final deployment settings as part of your deployment work.

## Artwork

`ARTWORK_CREDITS.json` records the sources of the sample film posters and spotlight artwork. Movie imagery belongs to its respective owners. These files identify the films in an educational prototype; the site does not claim ownership of the artwork.
