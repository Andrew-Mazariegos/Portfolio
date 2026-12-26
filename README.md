# Portfolio

The source of [andrewmazariegos.dev](https://andrewmazariegos.dev), the personal site of Andrew Mazariegos. It is being built in the open, and right now it is a placeholder page.

## Stack

- [Astro](https://astro.build) with TypeScript ([why Astro](docs/decisions/0001-astro-for-the-frontend.md))

## Run it locally

You need Node 22.23.4 or later and [pnpm](https://pnpm.io/installation).

```sh
pnpm install
pnpm dev
```

The site opens at `http://localhost:4321`.

## Commands

| Command      | What it does                         |
| ------------ | ------------------------------------ |
| `pnpm dev`   | Starts the site with live reload     |
| `pnpm build` | Builds the site into `apps/web/dist` |

## Layout

```
apps/web/          The site
docs/decisions/    Why the big choices were made
docs/commit-guidelines.md
                   How to name branches and write commits
.github/           Pull request template
```
