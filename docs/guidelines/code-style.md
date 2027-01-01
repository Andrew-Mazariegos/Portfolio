# Code style

Prettier and ESLint handle formatting. These rules cover what they don't.

## One responsibility

Give each function, component and test one job.

- If describing it needs an "and", consider splitting it.
- Split when the parts change for different reasons or are useful on their own, not only to make something shorter.
- A test checks one behavior, and its name says which. It can use several assertions to do that.

## Duplication

Write each fact once, such as a link, a color or a list that both a page and its test use.

- Share code when the copies must always change together.
- Leave similar code apart when it only looks alike today.
- In tests, some repetition is fine if it keeps each test easy to read on its own.

## Conditions and nesting

Keep the main path of a function easy to follow.

- Return early when a value is missing or invalid, so the rest of the function isn't indented.
- Keep logic to one or two levels deep. Before adding a third, return early or move a step into its own function.
- Ask positive questions, such as `if (isOpen)` instead of `if (!isClosed)`. An early return can be negative, such as `if (!button) return;`.
- Use a ternary for a simple choice between two values, and never put one inside another.

## Names and comments

- Start true or false names with `is`, `has` or `can`, and start functions that do something with a verb, such as `saveChoice`.
- Name a number or text whose meaning isn't obvious, such as `port` instead of `4400`.
- Use comments to explain why, not what. If the code needs explaining, try a clearer name first.

## Errors

Handle an error, or let it stop the work with a message that says what went wrong. If ignoring one is right, say why in a comment.

## Types

Let types catch mistakes where they are made. This applies to tests too.

- Give lists and data that people edit by hand a type.
- Prefer exact types, such as a list of allowed names, over `string`.
- Skip a type that TypeScript already works out correctly.
- Avoid `any`, and avoid `as` when it only silences an error.

## Vertical spacing

- Keep lines that do one small job together, without blank lines between them.
- Put one blank line between distinct steps, such as setup, early returns, main logic and the final return.
- Leave very short functions without blank lines. Tests have their own rule below.

## Tests

Arrange, act, assert: set up the page, do one thing, then check the result.

- Put a blank line between the three parts, even in a short test.
- Skip a part the test doesn't need.
- Check what should be true, not what shouldn't, where possible.
- Keep conditions out of tests. The nesting limit doesn't count `describe` blocks or loops that repeat a test, such as one for each look.

Run each test only where it can fail. Its folder in `apps/web/tests` decides that:

- **`run-once/`:** the screen size makes no difference, such as security headers or saving a choice.
- **`desktop/` or `phone/`:** what it checks only exists at that size, such as the Menu button on phones.
- **`tests/` itself:** it could pass at one size and fail at the other, such as a check for sideways scrolling.
