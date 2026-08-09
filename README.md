# Mikki-Stone

A small full-stack guestbook demo: an [Express](https://expressjs.com/) JSON API with a
vanilla-JS frontend and no external services (entries are stored in memory).

## Requirements

- Node.js >= 20 (developed against Node 22)

## Getting started

```bash
npm ci        # install dependencies from the lockfile
npm run dev   # start the dev server with auto-reload on http://localhost:3000
```

Then open http://localhost:3000 and sign the guestbook.

## Scripts

| Command        | Description                                      |
| -------------- | ------------------------------------------------ |
| `npm start`    | Start the server                                 |
| `npm run dev`  | Start the server with `--watch` auto-reload      |
| `npm test`     | Run the API test suite (`node --test`)           |
| `npm run lint` | Lint the codebase with ESLint                    |

## API

| Method | Path           | Description                             |
| ------ | -------------- | --------------------------------------- |
| `GET`  | `/api/health`  | Health check                            |
| `GET`  | `/api/entries` | List guestbook entries (newest first)   |
| `POST` | `/api/entries` | Create an entry `{ name, message }`     |

## Project layout

```
src/        Express app, HTTP server, and in-memory store
public/     Static frontend (HTML, CSS, JS)
test/       API tests (Node's built-in test runner)
```

## Cloud Agent environment

`.cursor/environment.json` configures the Cloud Agent environment: `npm ci` installs
dependencies on setup, and a `dev-server` terminal runs `npm run dev` on port 3000.
