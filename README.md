# Portfolio

The source of [andrewmazariegos.dev](https://andrewmazariegos.dev), the personal site of Andrew Mazariegos. It is being built in the open, and right now it is a placeholder page.

## Stack

- [Astro](https://astro.build) with TypeScript ([why Astro](docs/decisions/0001-astro-for-the-frontend.md))
- Cloudflare Workers for hosting ([why Cloudflare](docs/decisions/0002-cloudflare-workers-for-hosting.md))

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

## Deploys

Merging to `main` builds and deploys the site. It also redeploys once a day.

Deploys need two repository secrets, `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`. Without them, the deploy step is skipped.

## Layout

```
apps/web/          The site
docs/decisions/    Why the big choices were made
docs/commit-guidelines.md
                   How to name branches and write commits
.github/           Deploys and the pull request template
```
