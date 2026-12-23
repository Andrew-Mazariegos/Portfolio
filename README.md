# Portfolio

The source of [andrewmazariegos.dev](https://andrewmazariegos.dev), the personal site of Andrew Mazariegos. It is being built in the open, and right now it is a placeholder page.

## Stack

- [Astro](https://astro.build) with React and TypeScript ([why Astro](docs/decisions/0001-astro-for-the-frontend.md))
- Tailwind CSS, with components in the style of [shadcn/ui](https://ui.shadcn.com)
- Cloudflare Workers for hosting ([why Cloudflare](docs/decisions/0002-cloudflare-workers-for-hosting.md))
- Vitest, Playwright and axe for tests

## Run it locally

You need Node 22.23.4 or later and [pnpm](https://pnpm.io/installation).

```sh
pnpm install
pnpm dev
```

The site opens at `http://localhost:4321`.

## Commands

| Command         | What it does                                                      |
| --------------- | ----------------------------------------------------------------- |
| `pnpm dev`      | Starts the site with live reload                                  |
| `pnpm build`    | Builds the site into `apps/web/dist`                              |
| `pnpm check`    | Runs linting, formatting, link, type and unit checks, then builds |
| `pnpm test:e2e` | Runs the browser and accessibility tests against a fresh build    |
| `pnpm format`   | Formats every file                                                |

The first browser test run needs a browser: `pnpm --filter web exec playwright install chromium`.

## Checks and deploys

- **Pull requests** run every check above. When they pass, a preview is uploaded to Cloudflare and tested, and the pull request links to it.
- **Merging to `main`** builds and deploys the site. It also redeploys once a day.

Both need two repository secrets, `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`. Without them, the preview and deploy steps are skipped.

## Layout

```
apps/web/          The site
docs/decisions/    Why the big choices were made
.github/           Checks, deploys and dependency updates
```
