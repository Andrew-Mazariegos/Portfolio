# Portfolio

The source of [andrewmazariegos.dev](https://andrewmazariegos.dev), the personal site of Andrew Mazariegos. It is being built in the open, starting with the home page.

## Stack

- [Astro](https://astro.build) with TypeScript ([why Astro](docs/decisions/0001-astro-for-the-frontend.md))
- [Tailwind CSS](https://tailwindcss.com) for styling
- [Claude Design](https://claude.com/product/design) for the mockups the site is built from
- [Claude Code](https://claude.com/product/claude-code) for AI-assisted development
- [Playwright](https://playwright.dev) and [axe](https://github.com/dequelabs/axe-core) for browser and accessibility tests
- Cloudflare Workers for hosting ([why Cloudflare](docs/decisions/0002-cloudflare-workers-for-hosting.md))

## Run it locally

You need Node 26 and [pnpm](https://pnpm.io/installation).

```sh
pnpm install
pnpm dev
```

The site opens at `http://localhost:4321`. The tests also need Google Chrome installed.

## Commands

| Command       | What it does                                                       |
| ------------- | ------------------------------------------------------------------ |
| `pnpm dev`    | Starts the site with live reload                                   |
| `pnpm build`  | Builds the site into `apps/web/dist`                               |
| `pnpm test`   | Builds the site and tests it in Chrome, at desktop and phone sizes |
| `pnpm check`  | Runs the lint, format, link and type checks, then `pnpm test`      |
| `pnpm format` | Formats every file                                                 |

## Accessibility

The site aims to meet [WCAG 2.2](https://www.w3.org/TR/WCAG22/) at level AA. That applies to both of its looks, expressive and accessible, in light and dark ([why two looks](docs/decisions/0003-two-looks.md)).

`pnpm test` scans all pages with axe in all four combinations. Automated scans can't find every problem, so keyboard use, zoom and screen readers need checking by hand too.

## Screen sizes

The site is responsive, from phones 320 px wide to large desktop screens. In both looks:

- Pages fit the screen without sideways scrolling, even with text at 200%.
- Links and buttons are at least 44 px tall and wide.
- Nothing depends on hovering, because touch screens can't.

`pnpm test` runs at desktop and phone sizes and fails if a page scrolls sideways. Check 320 px, tablet sizes and 200% text by hand.

## Deploys

Merging to `main` builds and deploys the site.

Security headers are set in `apps/web/public/_headers`. They block scripts, styles, fonts and images from other sites until they are allowed there. Cloudflare Web Analytics is allowed, and Cloudflare adds its script on the live site only.

Deploys need two repository secrets, `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`. Without them, the deploy step is skipped.

GitHub runs `pnpm check` on each pull request. If it passes, the pull request gets its own preview, linked from its page. The preview is deleted when the pull request is merged or closed. Previews are public, and pull requests from forks and Dependabot don't get one.

## Layout

```
apps/web/          The site
docs/decisions/    Why the big choices were made
docs/guidelines/   How to write code, name branches and write commits
.github/           Checks, deploys, previews, weekly dependency updates and the
                   pull request template
```
