# Learn Playwright 4x

Hands-on Playwright Test exercises in TypeScript, progressing from the first
browser test to locators, tables, dropdowns, saved authentication state, and
custom reports. The examples use public demo applications and are intended for
learning; several include pauses or incomplete assertions that are called out
in the lesson notes.

## Contents

- [Setup](#setup)
- [Project structure](#project-structure)
- [How Playwright fits together](#how-playwright-fits-together)
- [Learning path](#learning-path)
- [Run the exercises](#run-the-exercises)
- [Reports and generated files](#reports-and-generated-files)

## Setup

Prerequisites: Node.js 18 or newer and npm.

```bash
npm install
npx playwright install chromium
```

Run the browser examples with an internet connection. The project has no
custom npm scripts; use the `npx playwright` commands below.

## Project structure

```text
tests/
  01_PlaywrightBasic/                 # fixtures and browser lifecycle
  02_TestAnnotation/                  # skip, only, fail, fixme, slow
  03_playwright_codegen/               # Codegen examples
  04_BCP_Browsercustomise/             # browser and context options
  05_Locators/                         # selectors and locator exercises
  06_Playwright_Builtinlocator/        # role, label, and text locators
  07_Session_Storage/                  # saved authentication state
  08_customReporter--copyfrompramodgit/ # test steps and reporter example
  09_MultipleElement_filter/           # collections and locator filters
  10_Webtable/                         # row lookup and pagination
  11_Web_Selectc_dropdown/             # native and custom dropdowns
  12_Iframe/                           # frame locators
  13_Alerts/                           # JavaScript alert, confirm, and prompt
StudyMaterial/                         # supplementary notes and reports
docs/images/                           # original quick-note diagrams
utils/CustomReporter.ts                # project HTML reporter
playwright.config.ts                   # test, browser, and reporter settings
package.json
package-lock.json
```

The PNG locator sheets and `createLogin.html` under `tests/05_Locators/` are
learning assets, not Playwright test files. `12.4.env` and
`user-session.json` are local-only inputs; never commit credentials or
authentication state.

## How Playwright fits together

![Diagram showing the Browser, isolated BrowserContexts, Pages, and locators](docs/images/browser-contexts.svg)

*One browser can host multiple isolated contexts; each context can contain multiple pages.*

- **Browser**: the browser process, such as Chromium.
- **BrowserContext**: an isolated browser profile with its own cookies and
  storage. Separate contexts can represent separate users.
- **Page**: one tab inside a context.
- **Locator**: a query for elements on a page or frame; use it to perform
  actions and make assertions.
- **Playwright Test fixtures**: the `page` fixture gives a test a ready-to-use
  page and its context. Prefer the fixture for ordinary tests; create a
  browser/context manually when an exercise is teaching that lifecycle.

![A Playwright test flow from fixture through actions to assertion](docs/images/test-flow.svg)

*Arrange the page, act through locators, and assert the behavior that matters.*

A useful test shape is **arrange, act, assert**: open the page, interact using
locators, then verify the visible result with `expect`.

## Learning path

### 1. Playwright Basic

#### `01_example.spec.ts` - Basic Test Fixture and Assertion

The test uses the built-in `page` fixture supplied by Playwright Test. It
navigates to `https://playwright.dev/` and uses:

```ts
await expect(page).toHaveTitle(/Playwright/)
```

The regular expression checks that the page title contains `Playwright`.
This introduces the complete test pattern: define a test, perform a browser
action, and verify the result with an assertion.

#### `02_multi_context.ts` - Browser and Context Isolation

The exercise launches one Chromium browser, then creates separate admin and
viewer browser contexts:

- `admincontext` has an `adminPage`.
- `viewercontext` has a `viewerPage`.

The code comment explains the main idea: **one browser and multiple contexts**.
Each context is isolated, so cookies, local storage, and other session state
do not automatically transfer between the admin and viewer users. The exercise
does not navigate or assert yet, and it does not close the browser; its purpose
is to understand the browser, context, and page hierarchy.

The comment also notes that browser context and page fixtures are used in
Playwright Test. In this standalone example, the lower-level API is used
directly instead.

#### `03_normal_pw.ts` - Lower-Level Browser Lifecycle

This exercise uses `chromium.launch()` directly rather than the Playwright Test
fixture. It creates a browser, context, and page, navigates to `example.com`,
reads the title, and closes resources.

The comment near cleanup explains the important order:

1. Close the page.
2. Close the browser context.
3. Close the browser.

Closing in this order releases page resources before the context and browser.
The `run()` function is defined but not called in the file, so it is a reusable
learning snippet rather than an automatically executing test.

#### `04_TTAVerify.spec.ts` - Website Verification Exercise

The test uses the `page` fixture and the comment `//launch the browser`
describes the first browser action. `page.goto()` opens the SDET Academy
website, providing a starting point for a future verification assertion.

The exercise demonstrates that navigation is often the first step in a test,
and a meaningful assertion should be added after the page has loaded.

**Basic Playwright lesson:** a browser launches Playwright, a context isolates
the session, a page represents one tab, and a test fixture can create the page
automatically.

### 2. Test Annotations

#### `06_TTA_Annotation.spec.ts` - Controlling Test Execution

This file demonstrates the main test annotations:

- `test('validate login', ...)` is a normal test.
- `test.skip()` is used for PayPal checkout because it should never execute.
- `test.only()` runs only the selected test and ignores the remaining tests.
  The comment explains that all other test cases are ignored while `only` is
  active.
- `test.fail()` documents a known bug by expecting `90` to equal `60`. The
  test executes, and Playwright records it as an expected failure rather than
  an unexpected failure.
- `test.fixme()` marks the upload test as something to fix later.
- `test.slow()` increases the test timeout and logs `test.info().timeout`.
- Conditional `test.fixme()` skips the mobile layout test only when
  `browserName === 'webkit'`, because the comment notes that Safari renders the
  menu differently.

The comment `//default-90%` notes that normal tests are the default expected
behavior. Annotation methods should be used intentionally: `test.only()` is
especially dangerous in committed suites because it hides other tests. This
exercise currently has `test.only()` active, so a normal local run selects only
that test. The configuration rejects focused tests when `CI` is set.

#### `07_DescribeAnnot.spec.ts` - Grouping and Test Status

`test.describe('LOGIN TESTCASES', ...)` wraps related login tests under a
group name. Playwright runs tests in parallel by default when configured to do
so; serial execution must be requested explicitly with
`test.describe.configure({ mode: 'serial' })`. This file does not configure
serial mode.

The file also demonstrates:

- `test.fixme()` for a test that needs a future fix.
- `test.skip()` for a test that should never execute.
- Multiple login tests grouped under one named section.

The comments explain that `fixme()` means “skip it for now and fix it later,”
while `skip()` means the test should not execute.

**Annotation lesson:** annotations communicate test intent and control
execution. They are useful for known bugs, pending work, browser-specific
limitations, and tests that must remain excluded.

### 3. Playwright Codegen

![Codegen workflow from recording interactions to running a reviewed test](docs/images/codegen-workflow.svg)

*Codegen records interactions and locators; review and refine the generated test before committing it.*

#### `05_codegen.spec.ts` - Recording and Replaying an Invalid Login

The test opens the TTACart login page, locates the username and password
fields using `data-test` attributes, fills invalid values, clicks the login
button, and asserts that the error message contains the expected text.

The comments document the Codegen workflow:

1. Run `npx playwright codegen https://app.thetestingacademy.com/playwright/ttacart/`.
2. Record actions in the browser.
3. Add or review the assertion.
4. Copy the generated code into the test file.
5. Run the test with `npx playwright test filename.spec.ts --headed`.

The exercise also demonstrates `locator(...).press('Tab')` to move focus and
the `toContainText()` assertion to verify only the required error text.

#### `codegen_task.spec.ts` - Recording a Valid Login

This exercise records a valid login flow:

1. Open the TTACart application.
2. Fill the demo login fields with the account configured for the exercise.
3. Click the login button.
4. Click the `TTACart` header.
5. Assert that the header contains `TTACart`.

The test demonstrates how Codegen can record interactions, but the generated
code should still be reviewed for clear locators, meaningful assertions, and
unnecessary repeated actions.

**Codegen lesson:** Codegen accelerates test creation, but the recorded result
is a starting point. A maintainable test should use stable locators and verify
business behavior rather than simply replaying every recorded click.

### Codex and Playwright Codegen

**Codex** is an AI coding assistant from OpenAI that can help developers
understand, write, refactor, review, and explain code. It works from prompts
and repository context, and it can assist with tasks such as designing a test,
fixing a failing locator, or explaining Playwright APIs.

**Playwright Codegen** is a different tool. It is part of Playwright and
records browser interactions, generating a starting script for a test.

| Tool | Main purpose | Example use |
| --- | --- | --- |
| Codex | AI-assisted coding and explanation | Ask it to explain a failing test or suggest a stable locator |
| Playwright Codegen | Record browser actions | Open a page, click and fill controls, and generate recorded test actions |

Codex can help review or improve code after Codegen has recorded it, but it
does not replace Playwright's browser recording workflow. Always review AI
suggestions and run tests before accepting them.

![Comparison of Codex and Playwright Codegen roles](docs/images/codex-codegen-comparison.svg)

*Codex assists with coding decisions; Playwright Codegen records browser interactions.*

![Codegen test review checklist for locators, assertions, waits, and cleanup](docs/images/codegen-review.svg)

*A recorded script is a draft: keep stable locators, explicit assertions, and only the actions required by the scenario.*

### 4. Browser Customization

#### `08_bcp.spec.ts` - Direct Browser, Context, and Page Creation

The comments label each stage:

- `//start browser`
- `//browser context`
- `//page`
- `//navigate to url`

The exercise defines a `run()` function that launches Chromium in headed mode,
creates a context and page, and navigates to TTACart. The function is not
called, and the close calls are not awaited, so this is an incomplete lifecycle
snippet rather than a runnable test.

#### `09_TTACART_DESKTOP_MOBILE.spec.ts` - Context Configuration

The desktop test creates a context with:

- A `1280 x 720` viewport.
- Locale `fr-FR`.
- Timezone `Europe/Paris`.
- Paris geolocation coordinates.
- The `geolocation` permission.

The mobile test creates another context with:

- A `375 x 667` viewport.
- Timezone `America/New_York`.
- New York geolocation coordinates.
- The `geolocation` permission.

The comments identify the desktop and mobile sections. `test.slow()` gives
both scenarios additional execution time. The exercise shows that context
options can simulate different devices, regions, and browser permissions
without changing the application code. It currently navigates without
assertions and does not explicitly close the manually created contexts.

**Customization lesson:** browser contexts are the correct place to configure
locale, timezone, geolocation, permissions, and viewport. These settings
should be isolated per context so one scenario does not affect another.

![Desktop and mobile test contexts can use different viewport and locale settings](docs/images/browser-contexts.svg)

*Configure each context before creating its page; settings belong to that context.*

### 5. Locators and Navigation

#### `10_TTC_goto.spec.ts` - Navigation Options and Event Sequence

The exercise configures `page.goto()` with:

- `referer: 'https://www.google.com/'`
- `timeout: 10000`
- `waitUntil: 'domcontentloaded'`
- `signal: AbortSignal.timeout(5000)`

The comment explains the navigation sequence:

1. The HTML response is received and can be committed to the DOM.
2. The `domcontentloaded` event fires.
3. The `load` event fires.
4. The `networkidle` event fires.

The comment also explains that `domcontentloaded` is the selected wait state,
and that `AbortSignal.timeout(5000)` aborts the request if it is not loaded
within five seconds. The navigation timeout is ten seconds, while the abort
signal provides a separate five-second limit.

The file comment gives the command for running the exercise:

```bash
npx playwright test tests/05_Locators/10_TTC_goto.spec.ts
```

The actual filename in this repository is `10_TTC_goto.spec.ts`, so the
command should use that filename.

#### `11_Project_vwo.spec.ts` - Login Navigation and Locator API

The test opens the Wingify login page using `domcontentloaded`, a four-second
timeout, and `AbortSignal.timeout(5000)`. It then creates a locator with
`page.locator('#id')`.

The comment lists the `locator()` API options:

- `has`
- `hasNot`
- `hasNotText`
- `hasText`

These options can narrow a locator by requiring or excluding a child locator
or text. The exercise provides the locator API shape as a learning note, but
the `#id` locator is not yet used to perform an action or assertion.
The login flow also contains `page.pause()` calls and a fixed delay for
debugging; resume the Inspector to continue when running it headed.

**Navigation and locator lesson:** navigation options control when and how a
page load completes, while locators identify elements for later actions and
assertions. A locator should be specific and should be paired with a clear
interaction or verification.

#### `11.1_task_wing_FreetrialErrVal.spec.ts` - Free-Trial Error Validation

This exercise validates the Wingify free-trial form:

1. Navigate to `https://wingify.com/free-trial/`.
2. Locate the email input by its `id`.
3. Fill it with a personal email address.
4. Click both consent checkboxes by their `id`.
5. Wait for the form to finish its client-side processing.
6. Locate the create button with a `data-qa` attribute.
7. Click the button only when it is enabled.
8. Read the validation message and verify the business-domain error text.

The exercise uses typed `Locator` variables and `page.locator()` with:

- An `id` selector for the email input and consent checkboxes.
- A `data-qa` attribute selector for the create button.
- `.first()` to select the first matching create button.
- A CSS class selector for the validation message.

The `isEnabled()` check prevents the click when the button is disabled.
`textContent()` reads the error message, and `expect(...).toContain()` checks
that the response contains the expected text:

```text
gmail.com doesn't look like a business domain. Please use your business email.
```

The exercise uses `page.waitForTimeout(5000)` to allow the form to process
before reading the result. A more maintainable future improvement would use a
Playwright condition or assertion to wait for the message instead of a fixed
timeout.

**Free-trial validation lesson:** combine stable selectors, typed locators,
enabled-state checks, and explicit assertions to verify a form's error
behavior. Prefer event-based waits over fixed delays whenever the application
allows it.

#### `11.2_task_cura.spec.ts` - Login and Appointment Navigation

This exercise opens the Katalon CURA demo, clicks the appointment button,
fills the username and password, and clicks the login button. It uses XPath
selectors for the link, input fields, and login button.

The exercise demonstrates:

- Navigating to an application before interacting with it.
- Using XPath selectors with `page.locator()`.
- Filling username and password fields.
- Clicking a login button.
- Logging the page's `h2` locator for inspection.

The test reads the appointment heading and asserts that its text contains
`Make Appointment`. It first waits a fixed two seconds; prefer a web-first
assertion such as
`await expect(page.getByRole('heading', { name: 'Make Appointment' })).toBeVisible()`
instead of the delay and manual text read.

**CURA lesson:** an automation flow can navigate and interact with a login
form, but the test should include an explicit assertion that proves the
expected page or state was reached.

#### `12.4_07dectask.spec.ts` - CSS Locators and Login Form Interaction

This exercise opens the Testing Academy multiple-element-filter page and
interacts with its login form. It demonstrates:

- Selecting the email field with the CSS ID selector `#email`.
- Selecting the password field with `input[id='password']`.
- Selecting the submit button with a compound selector that combines its
  `login-btn` class and `data-testid="login-button"` attribute.
- Filling inputs and clicking the submit button using Playwright locators.
- Supplying the email and password through environment variables rather than
  embedding account details in source code.

#### Study: Store test credentials in a local environment file

The test reads the `EMAIL` and `PASSWORD` environment variables. The
Playwright configuration uses `dotenv` to load them from a local file:

1. Create a file named `12.4.env` in the project root, beside `package.json`.
2. Add your test account details using these exact variable names:

   ```text
   EMAIL=your-test-email
   PASSWORD=your-test-password
   ```

3. Make sure `dotenv` is installed. If it is not already listed in
   `package.json`, install it from the VS Code terminal:

   ```powershell
   npm install --save-dev dotenv
   ```

4. In `playwright.config.ts`, load the file before defining the Playwright
   configuration:

   ```ts
   import dotenv from 'dotenv';
   import path from 'path';

   dotenv.config({ path: path.resolve(__dirname, '12.4.env') });
   ```

5. Keep `12.4.env` listed in `.gitignore`. Never commit or share the file,
   because it contains credentials.
6. Run the test:

   ```powershell
   npx playwright test tests/05_Locators/12.4_07dectask.spec.ts --headed
   ```

The test is skipped when `EMAIL` or `PASSWORD` is not set. Use a dedicated test
account, and never put real credentials directly in the spec.

When running a standalone script, load `12.4.env` explicitly with dotenv; the
default `dotenv.config()` looks for `.env`, not `12.4.env`. If Playwright reports
that a `page.fill()` value is `undefined`, verify the exact environment-variable
names and that the file is loaded before reading `process.env`.

The comments also show alternative CSS selectors for locating an email input,
including a placeholder-prefix selector and an ID attribute selector. Prefer
stable IDs or test-specific attributes when the page provides them.

**CSS locator lesson:** combine element, class, ID, and attribute selectors
when needed to uniquely identify controls; then fill or click the resulting
locator. Store credentials outside source code and make missing configuration
visible instead of silently submitting empty values.

![Quick guide for choosing accessible locators before CSS or XPath](docs/images/locator-choice.svg)

*Choose semantic locators first, then narrow repeated elements to the row or control you need.*

### 6. XPath Locators

#### `12_wingify_xpathlocator.spec.ts` - XPath and Data-Attribute Selectors

This exercise opens Wingify's free-trial form, fills the email field with an
invalid value using an XPath selector, accepts consent using a `data-qa`
selector, and submits the form. It then reads and asserts the validation
message.

**Learning point:** XPath can locate elements by attributes or text, while
test-specific attributes such as `data-qa` provide readable CSS selectors.
Prefer a stable, direct selector when one is available, and assert the
validation result rather than only logging it.

### 7. Playwright Built-in Locators

#### `11dectask.spec.ts` - BrowserStack Demo Checkout

The exercise selects username and password options from custom dropdowns,
adds an item to the cart, and fills the checkout form. It uses CSS/XPath
locators alongside `getByText()` and `getByRole()` to interact with the page.

**Learning point:** use role and text locators for user-facing controls, and
scope a locator to a matching product row before clicking its button. The
test currently uses a fixed delay before checking the checkout message.

#### `13_PW_Loc_wingefy.spec.ts` - Role and Text Locators

This test fills Wingify's login form with invalid credentials, selects a
checkbox, submits the form, and reads the error message. It demonstrates
`getByRole()`, `getByText()`, and a CSS locator. It includes `page.pause()` for
debugging and needs the Inspector resumed to continue.

#### `14_PW_CURA.spec.ts` - Label and Role Locators

This exercise navigates the CURA demo, opens the appointment form, fills
username and password by label, and submits using a role-based button locator.
It then asserts that the appointment heading is visible.

#### `15_TTACART.spec.ts` - Locked-User Validation

The test signs in to TTACart with a locked-out account, locates fields and
button by role, and verifies the alert text.

**Built-in locator lesson:** prefer accessible roles, labels, and visible
text when they identify the intended control clearly. Use CSS or XPath when
the page does not expose a useful accessible locator.

### 8. Authentication State with `storageState`

#### `sessionStorage.ts` and `16_TestWingifyDashboard.spec.ts`

`sessionStorage.ts` signs in to Wingify and saves the browser context state to
`user-session.json`. The dashboard tests load that file with Playwright's
`storageState` option, avoiding a repeated login. Generate the file locally
using the environment variables expected by `sessionStorage.ts`; the
dashboard tests will not run until the file exists. Those tests also contain
`page.pause()` calls for interactive debugging, and their `page.goto()` calls
are not awaited.

**Learning point:** Playwright's saved storage state is for reusing browser
authentication state. By default it stores cookies and local storage; it does
not automatically preserve JavaScript `sessionStorage`. Treat the generated
state file as sensitive and keep it out of Git.

![Quick flow for saving and reusing Playwright authentication state](docs/images/session-state.svg)

*Generate the state locally, reuse it for tests, and never check the state file into source control.*

### 9. Custom Test Reporting

#### `17_TTA_CustomReport.spec.ts` - Attach Screenshots to Test Steps

The test wraps browser actions in named `test.step()` calls, captures a
screenshot after each step, and attaches each image to its corresponding step.
It then verifies the locked-user error message.

#### `17_TTA_customReport.ts` and `utils/CustomReporter.ts` - Build a Custom HTML Report

The reporter consumes Playwright's test lifecycle events and writes a
timestamped HTML report under `tta-report/`. It collects test status, steps,
attachments, screenshots, videos, traces, and logs, and provides a report
history page. It also compares local test-status snapshots to identify flaky
results; optional AI analysis is not enabled.

**Reporting lesson:** Playwright's `test.step()` and attachments make it
possible to connect evidence to the action that produced it. A custom reporter
can turn test lifecycle events and those attachments into a project-specific
report. Generated report files and run snapshots should stay out of source
control.

![Flow from a Playwright run into its configured report outputs](docs/images/reporting-pipeline.svg)

*Use the HTML report for a quick run summary, Allure for its report view, and the custom report for project-specific details.*

### 10. Filtering Multiple Elements

#### `18_ME.spec.ts` - Read and Iterate Over Links

The test collects link text with `allInnerTexts()`, iterates through the
resulting strings, and clicks the matching forgotten-password link. This
shows the difference between an array of text values and an array of locators.

#### `19_Footer.spec.ts` - Collect Footer Links

This exercise collects and logs the visible text of all footer links. It
demonstrates that `allInnerTexts()` returns an array of strings.

#### `20_filterlocator.spec.ts` - Narrow a Locator by Text

The test filters a group of links with `filter({ hasText })` to find a
particular link, then chains a locator to interact with page content. The
current example does not await its click or `getAttribute()` calls; add those
`await`s when turning it into a reliable assertion.

**Filtering lesson:** use `filter()` to narrow a group of similar elements,
and chain from the matching element to target a related child. Await locator
actions and asynchronous reads.

### 11. Web Tables and Pagination

#### `14dectask.spec.ts` - Find Table Rows and Paginate

The first test filters a table row by employee name and selects its checkbox.
The second moves through a paginated employee table to find Luca Greco and
read a cell from the matching row.

#### `21_WT.spec.ts` - Find a Cell by Iterating Rows and Columns

This exercise builds XPath expressions dynamically, loops over table rows and
cells, finds Helen Bennett, and reads the adjacent country cell.

#### `22_WT.spec.ts` - Filter a Row and Read a Cell

The test filters the customer table for Helen Bennett and uses a cell index to
verify that her country cell contains `UK`. The separate `innerText()` call is
not awaited, so its console output is not the resolved cell text.

#### `23_WT_chainlocator.spec.ts` - Chain Locators Through Rows

This exercise locates all table rows, loops over them with `nth()`, and reads
each row's cell text with `allInnerTexts()`.

#### `24_css_has_locator.spec.ts` - Locate a Row with CSS `:has()`

The test uses CSS `:has()` to find a table row containing Rohan Mehta, then
selects the input inside that row. It currently uses a fixed five-second wait
and does not assert the selected state.

#### `25_Pagination.spec.ts` - Search Until the Row Is Found

This test repeatedly checks the current page for Luca Greco and clicks the
Next button until the row is found or there are no more pages. It pauses for
Inspector debugging when the row is found; the page-change step would be more
reliable if it waited for the table rows to update after clicking Next.

#### `26_PaginationFixture.spec.ts` - Return a Matching Row from a Helper

`findRowByName()` accepts a page and a name, searches each table page, and
returns the matching row locator. The tests use that locator to read email and
country cells. In the second test, the helper is currently called with
`Luca Greco` even though the test declares `Pramod Dutta`; correct the argument
before using that test to verify Pramod's row.

**Table lesson:** scope cell and checkbox locators to the matching row to
avoid selecting data from another employee. For pagination, inspect the
current page before clicking Next, and stop with a clear failure when the
Next button is disabled.

![Quick flow for finding a matching row across table pages](docs/images/pagination-search.svg)

*Check the current page first; advance only when Next is enabled, and wait for the rows to update.*

### 12. Dropdowns

#### `27_Dropdown.spec.ts` - Native HTML Select

The exercise selects `Option 2` from a native `<select>` element with
`selectOption()`.

#### `28_L1_DropDown.spec.ts` - Custom Dropdown Options

This test opens language and experience dropdowns and chooses options by
accessible role or visible text.

#### `28_L2_DropDown.spec.ts` - Searchable and Multi-Select Controls

The exercise selects an item from a searchable single-select, adds multiple
chips, creates/selects tags, and searches an asynchronous city dropdown.
It ends with `page.pause()` for inspection; resume the Inspector to let the
test finish.

**Dropdown lesson:** use `selectOption()` for native `<select>` controls.
Custom dropdowns are interactive widgets, so open them first and then select
their visible options or chips.

![Quick comparison of native select and custom dropdown interactions](docs/images/dropdown-types.svg)

*Native controls use `selectOption()`; custom widgets require opening and selecting their visible options.*

### 13. Add and Search for an Employee

#### `16decTask.spec.ts` - Reusable Employee Helpers

`addEmployee()` generates names, fills the OrangeHRM employee form, captures
the employee ID, and returns all four values as an object. `search()` receives
that object, checks the Employee List for a row matching the ID and names, and
uses pagination when the row is not on the current page.

**Learning point:** data returned by one helper can be passed to another
helper as a typed object. This keeps the generated test data consistent
between creation and search. The search intentionally throws if it reaches
the last page without finding a match; the live demo flow should be verified
before treating the exercise as a passing end-to-end test.

### 14. Frames

#### `29_iframe.spec.ts` - Locate and Interact Inside an Iframe

The test uses `frameLocator('#frame-one')` to target the vehicle form inside
an iframe, fills fields, selects an option, and submits the form. It then
pauses for interactive inspection and reads the output from inside the frame.

**Learning point:** page-level locators do not cross into an iframe. Start
with a `FrameLocator`, then chain the same kinds of locators and actions within
that frame. Replace the debugging pause and console output with an explicit
assertion for unattended test runs.

![Quick path from the main page into an iframe and its controls](docs/images/iframe-locator.svg)

*Select the frame first, then locate and assert elements inside that frame.*

### 15. JavaScript Alerts

#### `combineallert.spec.ts` - Alert, Confirmation, and Prompt Dialogs

The exercise uses `page.once('dialog', ...)` to register a one-time dialog
listener before clicking the control that opens a JavaScript dialog:

- The simple alert uses `dialog.accept()` and verifies
  `You successfully clicked an alert`.
- The confirmation dialog is accepted and verifies `You clicked: Ok`.
- The prompt dialog is accepted with `hello samrin` and verifies
  `You entered: hello samrin`.

The exercise prints the dialog type and message with `console.log()`, then
asserts the visible result in `#result`.

**Learning point:** dialog listeners must be registered before the action that
opens the dialog. For the alert, confirmation, and prompt, use
`dialog.accept()`; a prompt can receive a response string. Use
`dialog.dismiss()` when the scenario requires cancellation.

**Current note:** this is a learning example that should be made
production-ready by awaiting `page.goto()`, the click actions, and the dialog
acceptance callback. The file also imports `Locator` without using it.

## Run the exercises

The configured test directory is `tests`. Playwright discovers files ending in
`.spec.ts`.

Run all discovered tests:

```bash
npx playwright test
```

The annotation lesson currently contains `test.only()`, so a local run can
focus on just that test. Remove it when you want the complete suite; CI rejects
focused tests when `CI` is set.

Run one test file:

```bash
npx playwright test tests/01_PlaywrightBasic/01_example.spec.ts
npx playwright test tests/03_playwright_codegen/05_codegen.spec.ts
npx playwright test tests/05_Locators/10_TTC_goto.spec.ts
npx playwright test tests/13_Alerts/combineallert.spec.ts
```

Record and open a trace for a single test:

```powershell
npx playwright test tests\05_Locators\12.4_07dectask.spec.ts --trace on
npx playwright show-trace "C:\path\to\trace.zip"
```

`--trace on` records a trace for passing tests too. The default configuration
uses `trace: 'on-first-retry'`, so a trace is not normally saved on a passing
first attempt. Find the generated `trace.zip` inside the test's folder under
`test-results/`, then replace the example path above with its full path.

Run a test in headed mode:

```bash
npx playwright test tests/03_playwright_codegen/05_codegen.spec.ts --headed
```

`02_multi_context.ts` and `03_normal_pw.ts` are standalone library examples,
not test specs. `08_bcp.spec.ts` currently defines a `run()` function but does
not register or invoke a test, so Playwright does not list it as a test.

## Reports and generated files

The configuration enables the HTML and list reporters, Allure, and the custom
TTA reporter. It also records screenshots and videos for every test and
captures traces on the first retry. These options can make test runs and
generated output larger. The Chromium project uses the `Desktop Chrome`
device preset, which sets a 1280-by-720 viewport and a 1920-by-1080 screen.
The browser is configured to run headed; the global `use.viewport` value is
overridden by the project preset.

After a test run, open the Playwright HTML report with:

```bash
npx playwright show-report
```

The installed Allure reporter can serve its results with:

```bash
npx allure serve allure-results
```

The custom reporter writes timestamped HTML, history, screenshots, videos, and
traces under `tta-report/`; its flaky comparison snapshots are under
`reports/runs/`. Playwright also creates `test-results/`, `playwright-report/`,
and `allure-results/`. These are generated outputs and are ignored by Git.
`user-session.json` and `12.4.env` are also ignored because they may contain
authentication state or credentials.

See the [Allure Playwright documentation](https://allurereport.org/docs/playwright/).
