# 0002: Cloudflare Workers for hosting

- **Status:** Accepted
- **Date:** 2026-12-23

## Context

The site is a folder of static files on a custom domain. A traffic spike must not create a bill or take the site down. Each pull request should get its own preview link.

## Decision

Serve the files as Cloudflare Workers static assets on the free plan. GitHub Actions builds and deploys them.

## Alternatives

- **GitHub Pages:** free and simple, but limited to about 100 GB of traffic a month, with no built-in pull request previews.
- **Vercel and Netlify:** both have good previews. Their free plans can pause the site when a monthly limit is reached.
- **Cloudflare's own GitHub connection:** less to set up, but deploys would not wait for this repository's tests.

## Consequences

- Requests for static files are [free and unlimited](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/).
- The free plan allows [20,000 files of up to 25 MB each](https://developers.cloudflare.com/workers/platform/limits/). Videos need another home.
- Previews are public at a `workers.dev` address. The Cloudflare feature behind them is in beta.
- The domain and its DNS are at Cloudflare too. The site itself can move to any static host.
