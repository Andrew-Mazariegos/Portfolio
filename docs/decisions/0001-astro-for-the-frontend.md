# 0001: Astro for the frontend

- **Status:** Accepted
- **Date:** 2026-12-23

## Context

The site is mostly text, photos and lists, with a few interactive parts such as a filterable timeline. It should load fast, show up well in search, work without JavaScript and cost nothing to host. It should also show React and TypeScript work, because employers will read the code.

## Decision

Use Astro, with React components only for the parts that need interaction.

## Alternatives

**Vite with React.** Astro already uses Vite as its build tool, so this means a plain Vite and React app without Astro on top.

- A plain React app builds its pages in the browser. Astro renders them to HTML ahead of time and [sends no JavaScript by default](https://docs.astro.build/en/concepts/why-astro/).
- Vite can pre-render pages, but its rendering API is [low-level and meant for library and framework authors](https://vite.dev/guide/ssr). Astro includes routing, typed content files and image resizing.
- It would be the better choice for an app that is interactive throughout, such as a dashboard.

**Next.js with static export.** It is the name employers know best and would also work. Its static export needs a custom setup for image resizing, which matters on a site with photo albums.

## Consequences

- Pages are plain HTML files, so any static host can serve them.
- Interactive parts are separate islands. Sharing state between them takes more work than in a single React app.
- Astro has its own file format to learn.
