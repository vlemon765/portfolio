# Static portfolio site

The version of the portfolio that Netlify deploys. It needs no backend.

- Add or edit projects in `src/data/projects.ts`.
- The contact form uses Netlify Forms. Its fields are declared in `public/__forms.html`.
- `npm install`, then `npm run dev` to preview at http://localhost:3000.
- `npm run build` writes the finished site to `out/`.

The full version, with the admin page and API, is in `../frontend` and `../backend`.
