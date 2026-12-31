# Commit guidelines

Commits and pull request titles follow [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/).

```
type(scope): short summary

Why the change was needed, if it isn't obvious.
```

## Types

| Type       | Use it for                                    |
| ---------- | --------------------------------------------- |
| `feat`     | Something new that a visitor can see or use   |
| `fix`      | A bug fix                                     |
| `docs`     | Documentation only                            |
| `style`    | Formatting only, with no change in behavior   |
| `refactor` | Restructuring with no change in behavior      |
| `perf`     | A speed improvement                           |
| `test`     | Adding, changing or removing what tests check |
| `build`    | Dependencies, build settings and local tools  |
| `ci`       | GitHub Actions, deploys and other automation  |
| `chore`    | Upkeep that fits nowhere else                 |

Use `refactor` for any restructuring, including tests and workflows, and put the area in the scope. This makes it clear from the title that nothing should work differently. Changes to only documentation or formatting keep `docs` and `style`.

## Scope

Add one when a single area is clearly the subject, and leave it out otherwise. Use an area of the site, such as `career`, `photography`, `footer` or `theme`, or of the repository, such as `readme`, `guidelines`, `tests`, `ci` or `deps`.

## Rules

- Write the summary as a command: "add", not "added".
- Keep the summary under 72 characters, with no period at the end.
- Make one logical change per commit.
- Mark a breaking change with `!` before the colon, such as `feat(theme)!: …`.

## Branches

Name a branch `type/short-description`, with the same types as commits. Use lowercase words joined by hyphens, and say what the work is, not its number or order.

- `feat/career-timeline`
- `fix/theme-after-reload`
- `docs/repository-rules`

## Commit examples

- `feat(career): add timeline filters`
- `fix(theme): keep dark mode after reload`
- `refactor(tests): share the repeated checks`
- `ci: run accessibility scans on pull requests`

## Merging

Pull requests are squash merged, so each one becomes a single commit on `main` with the pull request title as its summary.
