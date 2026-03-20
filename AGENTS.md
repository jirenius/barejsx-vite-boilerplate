# AGENTS

## Project
- This is a minimal `barejsx` + Vite + TypeScript boilerplate.
- The app entry is [src/main.tsx](C:\dev\modapp\barejsx-vite-boilerplate\src\main.tsx).
- The HTML entry is [index.html](C:\dev\modapp\barejsx-vite-boilerplate\index.html).
- JSX is configured through `tsconfig.json` with `jsxImportSource: "barejsx"`.

## Commands
- Install dependencies:
  - `npm install`
- Start the dev server:
  - `npm run dev`
- Run the TypeScript check:
  - `npm run typecheck`
- Build the production bundle:
  - `npm run build`
- Preview the production build:
  - `npm run preview`

## Verification
- Minimum verification for code changes:
  - `npm run typecheck`
  - `npm run build`
- If the change affects runtime inspect the running app in browser.

## Chrome MCP
- To inspect the running app in a browser, start the dev server first unless it is already running.
- Vite usually serves the app at `http://localhost:5173/` unless the port is taken.
- Typical Chrome MCP flow:
  - open a page with `new_page` or `navigate_page` to the local Vite URL
  - use `take_snapshot` to inspect the rendered structure
  - use `list_console_messages` to check runtime errors
  - use `list_network_requests` if asset loading is relevant
  - use `take_screenshot` if visual confirmation is needed
- If you need to verify the production output instead of the dev server, run `npm run preview` and navigate to the preview URL Vite prints.

## Notes
- The current example uses:
  - `const elem = <Elem>...</Elem> as Elem;`
- That cast is intentional because `barejsx` currently types JSX expressions broadly as `JsxExpression`.
- Prefer editing source files under `src/`. Do not edit generated build output.
