# Learn Playwright 4x

A collection of small TypeScript examples for learning Playwright browser
automation. The examples cover Playwright Test fixtures, browser contexts, and
the lower-level browser/context/page APIs.

## Setup

```bash
npm install
npx playwright install chromium
```

## Examples

| File | What it demonstrates |
| --- | --- |
| [`tests/01_example.spec.ts`](tests/01_example.spec.ts) | A Playwright Test using the built-in `page` fixture to open `playwright.dev` and assert that the page title contains `Playwright`. |
| [`tests/02_multi_context.ts`](tests/02_multi_context.ts) | Launching one Chromium browser and creating separate admin and viewer browser contexts, each with its own page. This illustrates context isolation; it does not yet navigate or make assertions. |
| [`tests/03_normal_pw.ts`](tests/03_normal_pw.ts) | Using the Playwright library directly: launch Chromium, create a context and page, open `example.com`, read the title, and close the page, context, and browser in order. The `run` function is defined but is not called in this file. |
| [`tests/04_TTAVerify.spec.ts`](tests/04_TTAVerify.spec.ts) | A Playwright Test using the `page` fixture to open the SDET Academy page. |

## Run the Playwright Test examples

The configured test directory is `tests`, and the default test pattern discovers
the `.spec.ts` files. Run both test examples with:

```bash
npx playwright test
```

Run one test file:

```bash
npx playwright test tests/01_example.spec.ts
npx playwright test tests/04_TTAVerify.spec.ts
```

Playwright writes an HTML report after a run. Open it with:

```bash
npx playwright show-report
```

The `02_multi_context.ts` and `03_normal_pw.ts` files are standalone learning
snippets, not Playwright Test specs, so the test runner does not discover them.
