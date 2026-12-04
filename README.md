# Football web game

This repository contains the code for the online 2D football game.
It is based on the [desktop] client.

It is a [React](https://react.dev/) app built with [Vite](https://vite.dev/) and managed with [pnpm](https://pnpm.io/).

[desktop]: https://github.com/lipinskipawel/LAN-Game

## Getting started

The Node.js version is set in `.node-version`.

Install the dependencies:

```bash
pnpm install
```

### Football server (required)

The app talks to the football server over WebSocket, so the server must be running
on `ws://localhost:8080` (the lobby is at `ws://localhost:8080/lobby`).
The URLs are set in `src/config.js`.

## Available scripts

### `pnpm dev`

Runs the app in development mode.\
Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

The page reloads when you save changes.

### `pnpm test`

Runs the tests with [Vitest](https://vitest.dev/) in watch mode.
Use `pnpm test --run` to run them once.

### `pnpm build`

Builds the app for production into the `dist` folder.

### `pnpm preview`

Serves the production build from `dist` locally, so you can check it before deploying.
Run `pnpm build` first.

## Learn more

- [Vite documentation](https://vite.dev/guide/)
- [Vitest documentation](https://vitest.dev/guide/)
- [React documentation](https://react.dev/)
- [pnpm documentation](https://pnpm.io/motivation)
