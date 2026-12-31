# Working in this repository

`README.md` covers setup, commands and the folder layout.

## Planning

- Plan first. Before writing code, share a short plan of the pull requests, their order and what each contains, and wait for agreement.
- Keep each pull request to one purpose: one feature, one fix or one chore. Split bigger work into a series of small pull requests.
- Add only what the current pull request needs. Leave settings, dependencies, folders and ignore rules for later work to the pull request that uses them.

## Code

- Before writing or changing code, read `docs/guidelines/code-style.md` and follow it.
- Pages must work without JavaScript. Add a script only where a page needs one.

## Commits and pull requests

- Before creating a branch and before every commit, read `docs/guidelines/commits.md` and follow it. Pull request titles use the commit format.
- Run `pnpm check` before opening a pull request.
- Fill in every section of `.github/PULL_REQUEST_TEMPLATE.md` that applies.

## Documentation

Documentation ships in the same pull request as the change it describes.

- Update `README.md` when a command, tool, page or content step changes.
- Add a record in `docs/decisions/` when a big choice is made or reversed. Don't rewrite an accepted record; add a new one that supersedes it.

## Safety

- Never commit secrets, or photos that still hold location data. The repository is public.
