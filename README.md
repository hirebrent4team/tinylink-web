# tinylink-web

Admin UI for the tinylink URL shortener API. React, TypeScript, Vite.

## Running it

```
npm install
cp .env.example .env
npm run dev
```

Enter the API base URL and your API key in the settings form at the
top of the page. Point ALLOWED_ORIGINS on the tinylink server at
http://127.0.0.1:5173 (the Vite dev server) so CORS allows the request.

## Why the API key is not a VITE_ env var

Vite inlines every VITE_* variable into the client bundle at build
time, so anything placed there ships in plain text to every visitor.
The API base URL is fine there since it is not sensitive, but the key
is entered by hand in the UI and kept in localStorage for convenience
across reloads instead.

## Tests

```
npm test
```

Vitest plus React Testing Library, jsdom environment. Every module and
component has its own test file: the API client (mocking global
fetch), localStorage persistence, and all three components including
App itself (mocking the API layer, using jsdom's real localStorage).

Tests are written to be falsifiable, not tautological: App's tests
assert that a created link is actually persisted to localStorage (not
just present in component state), that a failed refresh shows the
real server error message, and that delete actually empties the list
back to the empty state - each a concrete claim that fails if the
underlying wiring breaks.

## Build

```
npm run build
```

Type-checks with tsc, then bundles with Vite.
