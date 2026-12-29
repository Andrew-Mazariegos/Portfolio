# 0003: Two looks, expressive and accessible

- **Status:** Accepted
- **Date:** 2026-12-29

## Context

The site should show some personality, with bold type and artwork inspired by climbing. Decoration can also make pages harder to read or use for some visitors.

## Decision

Offer two looks, each in light and dark. Visitors see the expressive look first and can switch to the accessible one. The browser remembers the choice.

- **Expressive:** the "Big wall" design, with Barlow and Barlow Condensed.
- **Accessible:** plainer layouts, with Atkinson Hyperlegible.

Both use the Lagoon colors and must meet WCAG 2.2 AA. The accessible look is an extra choice, not a reason for the expressive one to fall short.

## Alternatives

- **One look for everyone:** half the design and testing work, but it would have to hold back on decoration or on readability.
- **Accessible look first:** the safer default, but most visitors would never see the design with more personality.
- **Other expressive designs:** "Darkroom" and "Gym board" were also mocked up. Big wall was chosen.

## Consequences

- Every page is built and tested in both looks, in light and dark.
- Without JavaScript, visitors get the expressive look and can't switch.
- Colors and fonts are set once for each look, in `apps/web/src/styles/global.css`.
