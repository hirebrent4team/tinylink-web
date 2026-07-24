# tinylink-web

Admin UI for the
[tinylink](https://github.com/hirebrent4team/tinylink) URL shortener
API. React, TypeScript, Vite.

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

## Other projects in this portfolio

- [ratelimit](https://github.com/hirebrent4team/ratelimit) - Go. Rate limiting middleware library, token bucket and sliding window.
- [tinylink](https://github.com/hirebrent4team/tinylink) - Node/Express/SQLite. URL shortener REST API.
- [disc-shard](https://github.com/hirebrent4team/disc-shard) - Rust. CSV and JSON data wrangling CLI.
- [k8s-terraform-demo](https://github.com/hirebrent4team/k8s-terraform-demo) - Terraform/Helm/Kubernetes. Terraform-managed Helm release, tested on an ephemeral cluster.
- [customer-churn-ml](https://github.com/hirebrent4team/customer-churn-ml) - Python/scikit-learn. Churn prediction pipeline with a reproducible train and predict CLI.
- [local-rag](https://github.com/hirebrent4team/local-rag) - Python. Retrieval-augmented generation pipeline that runs entirely offline.
