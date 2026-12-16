# Galactic Starship Emporium — Desktop App (Electron)

## Theme

A fictional Star Wars starship shop priced in **galactic credits**, with a holonet-style interface.
It is the desktop version of the "Collector" web project (React + TypeScript + Vite + react-router):
catalog with search / category filter / sorting / reverse order, detail page, global basket (max. 5 units
per ship), basket page and a 404 page. The web functionality is unchanged; the app is now wrapped,
secured and extended with Electron.

Ship images are loaded by URL from Wikimedia (see `CREDITS.md`), so an internet connection is needed to see them.

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev:vite` | Starts only the Vite dev server (`http://127.0.0.1:5173`). |
| `npm run dev` | Starts Vite and Electron together (window with hot reload and DevTools). |
| `npm run build` | Type-checks (`tsc -b`) and builds the React app into `dist/`. |
| `npm run start` | Builds and launches the production version in Electron. |
| `npm run dist:dir` | Builds and generates the unpacked executable in `release/` (for local testing). |
| `npm run dist` | Builds and generates the final installer / executable for the current OS in `release/`. |

```bash
npm install
npm run dev        # development
npm run start      # production mode, no packaging
npm run dist:dir   # unpacked app
npm run dist       # installer
```

The execution mode comes from the `NODE_ENV` environment variable (set with `cross-env`), never from editing the source.

## Operating system of the executable

- The executable delivered with this project was built on **macOS (Apple Silicon, arm64)**: `Galactic Starship Emporium-1.0.0-arm64.dmg`.
- Download: https://github.com/yterlow/galactic-starship-emporium/releases/tag/v1.0.0
- The app is not code-signed: on first launch use right-click → Open.
- `npm run dist` on **Windows** produces an NSIS installer and on **Linux** an AppImage (targets are configured in the `build` block of `package.json`).

## Native system features

1. **A — Data persistence in the file system.** The basket is stored as JSON (`basket.json`) in
   `app.getPath("userData")`. The renderer asks for it on startup (`useEffect` → `loadBasket()`) and sends every
   change (`saveBasket(basket)`). The main process validates the schema both when receiving and when reading the file
   (corrupted / missing files give an empty basket) and writes atomically (temp file + rename).
2. **C — Native OS notifications.** Adding a ship to the basket triggers a desktop notification built in the main
   process (`Notification.isSupported()` is checked first). The renderer only sends the ship name and quantity, which are validated.
3. **D — Native menus and reverse IPC.** A native application menu (built with `Menu.buildFromTemplate`) with role-based
   items and a custom **Hangar** menu: *Go to Catalog* (`Ctrl/Cmd+1`), *Go to My Basket* (`Ctrl/Cmd+B`) and
   *Empty Basket* (`Ctrl/Cmd+Shift+Backspace`). The main process sends events with `webContents.send`; the preload exposes
   subscription functions that return a cleanup function, and React registers them in a `useEffect`.

## Security

`contextIsolation: true`, `nodeIntegration: false`, `sandbox: true` and an explicit preload path; DevTools disabled in
production; a minimal `contextBridge` API (no generic `send` / `invoke`, `ipcRenderer` is never exposed); every
renderer → main call uses `ipcRenderer.invoke` / `ipcMain.handle` and checks `event.senderFrame.url`; `will-navigate`
blocking; `setWindowOpenHandler` denies windows and only opens `https:` links in the system browser; a Content Security
Policy injected only in production builds by a Vite plugin; single instance lock.

## Project structure

```
build/icon.png        1024x1024 application icon
electron/
  main.cjs            main process: window, lifecycle, navigation control, single instance
  preload.cjs         secure bridge (window.electronAPI)
  security.cjs        trusted-origin checks (dev server / dist/index.html)
  ipc.cjs             IPC handlers with validation
  store.cjs           JSON file persistence + schema validation
  menu.cjs            native application menu
src/                  React + TypeScript renderer (components, pages, data, utils, electron.d.ts)
```

Routing uses `HashRouter` because pages are loaded from `file://` in production.
