# Working in this repository

- Documentation ships in the same pull request as the change it describes.
  - Update `README.md` when a command, tool, page or content step changes.
  - Add a record in `docs/decisions/` when a big choice is made or reversed. Don't rewrite an accepted record; add a new one that supersedes it.
- Run `pnpm check` and `pnpm test:e2e` before opening a pull request.
- Pages must work without JavaScript. Add a script or a React island only where a page needs one.
- Every page needs to pass the axe scan in light and dark.
- Never commit secrets, or photos that still hold location data. The repository is public.
