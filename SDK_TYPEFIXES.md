# geoMaster SDK and TypeScript corrections

This update consolidates the Devvit 0.15 client/server APIs and corrects several TypeScript boundary issues.

## Changes

- Pins `@devvit/web`, `@devvit/analytics`, and the `devvit` CLI package to `0.15.6` so the client SDK, Journeys client, and CLI are not resolved from different 0.15 patch releases.
- Keeps `requestExpandedMode` from `@devvit/web/client`. This API is supported in Devvit 0.15 and requires the trusted click event to be passed synchronously.
- Keeps `telemetry` from `@devvit/analytics/client/reddit`. The Devvit Journeys documentation uses this import and documents `appReady`, `startJourney`, `progress`, and `endJourney`.
- Adds a narrowly scoped typed adapter for Redis WATCH reads. The Devvit documentation demonstrates that watched `get` and `hGetAll` calls return the Redis values before `MULTI`; some published declaration versions incorrectly model these methods as returning `TxClientLike`.
- Allows missing Redis string values (`undefined`) in the JSON reader and missing hashes in player-profile parsing.
- Validates Reddit post IDs as `t3_...` before passing them to `reddit.submitComment`.
- Removes the redundant custom-post `styles.height` override. The `default` entry point already declares `height: "regular"` in `devvit.json`, so the post retains its intended height without passing a string to the SDK's `EntrypointHeight` enum.
- Guards the optional D3 projection inverse before calling it.
- Removes the unsupported `configFile` property from the Vite server configuration.
- Excludes two obsolete components (`ClassicQuiz.tsx` and `ClueViewer.tsx`) from TypeScript compilation. The current application uses `QuizMode.tsx` and `LocalExpedition.tsx`; the obsolete files are not part of this source archive.

## Important clean-install instruction

Extract this ZIP into a **new, empty project folder**. Do not extract it over an older geoMaster folder. Extracting over an existing directory does not remove old files, which can leave obsolete `.tsx` files behind and cause TypeScript to compile code from two different app versions.

If you are keeping an existing working directory instead, remove these obsolete files only if they are present and no longer imported by your application:

- `src/client/components/ClassicQuiz.tsx`
- `src/client/components/ClueViewer.tsx`

Do not delete `QuizMode.tsx`, `LocalExpedition.tsx`, or any of the current components.

## Runtime requirements and verification

- Node.js `24.18.0` or later, as specified by `.nvmrc` and `package.json`.
- Install dependencies in the clean folder before running `npm test` or `npm run build`.
- The package registry was unreachable during preparation, so a dependency install, full TypeScript check, Vitest run, and production build could not be executed here. TypeScript/TSX syntax parsing and static source/config checks were performed; these are not substitutes for the full project test and build.

## Follow-up client API declaration fix

The follow-up TypeScript run showed that the installed Devvit 0.15 client declaration bundles did not expose two runtime APIs that are documented for Devvit Web 0.15:

- `requestExpandedMode` from `@devvit/web/client`
- `telemetry` from `@devvit/analytics/client/reddit`

`src/types/devvit-client-api-compat.d.ts` now augments those existing modules with the documented method signatures. This is a type-declaration compatibility layer only; the application still imports and calls the official Devvit runtime APIs. It does not implement a browser-side substitute.

The same run also exposed a variable-name regression in `readUserStats()`. The Redis hash is now normalized to `values = raw ?? {}` before the parser reads streak and flair fields, covering a missing profile as well as a populated one.
