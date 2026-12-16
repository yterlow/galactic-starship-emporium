# Theoretical Questionnaire — Galactic Starship Emporium (Electron)

## Question 1 (Q1) – Architecture and Implementation of Native Features

I implemented three native features: **A** (file system persistence), **C** (native OS notifications) and
**D** (native menus with reverse IPC). Shared rules for all of them: the renderer never touches Node.js; it only calls the
functions exposed in `window.electronAPI` by `preload.cjs`, every handler lives in `electron/ipc.cjs` and starts with
`isTrustedSender(event)` (it checks that `event.senderFrame.url` is the Vite dev server `http://127.0.0.1:5173` in
development, or exactly `dist/index.html` through `file://` in production), and each handler returns only the data the UI needs.

### Feature A — Basket persistence in a JSON file

- **Utility for the user:** the basket survives closing the app, and it is stored in the user's own data folder
  instead of the browser storage that can be cleared.
- **APIs:** `app.getPath("userData")`, `path.join`, `fs/promises` (`readFile`, `writeFile`, `rename`, `mkdir`), `ipcMain.handle`, `ipcRenderer.invoke`, `contextBridge`.
- **Where the code runs and why:**
  - *Renderer* (`App.tsx`): a `useEffect` asks for the stored basket on startup, and another `useEffect` (dependency `[basket, isBasketLoaded]`) sends it on every change. It can't use `fs`, and must not.
  - *Preload*: exposes `loadBasket()` and `saveBasket(basket)`, each wrapping one `invoke` on a fixed channel.
  - *Main* (`ipc.cjs` + `store.cjs`): the only process allowed to access the disk; it decides the path, validates and writes.
- **IPC flow:**
  1. `basket:load` — renderer → main, no arguments. Main reads `userData/basket.json` and returns a `Record<number, number>` (`{}` if there is nothing valid).
  2. `basket:save` — renderer → main, argument: basket object `{ "<itemId>": quantity }`. Main validates it, writes `basket.json.tmp` and renames it to `basket.json`, and returns `true`/`false`.
  3. The renderer sanitizes the loaded basket again (`sanitizeBasket`: ids must exist in the catalog) before using it, and only saves after the load finished, so an empty initial state never overwrites the saved file.
- **Validation / defensive programming:** schema validation (`validateBasket`) on data coming from the renderer *and* on data read from the file: plain object, max. 500 entries, keys are positive integer ids, values are integers from 1 to 5. Invalid input is rejected (`false`); a missing file, unreadable file or corrupted JSON returns an empty basket without crashing; writes are atomic so a crash can't leave a half-written file; the single instance lock prevents two processes writing the same file.
- **Why not in a normal web app:** a browser can't choose or write a real file in the user's data folder, and web storage (`localStorage`) is sandboxed per origin and can be wiped by the user. Only the main process has full file system access.

### Feature C — Native OS notifications

- **Utility:** the user gets an operating-system notification ("Hangar updated: X-wing added to your basket (2 units)") that belongs to the OS notification center, not to the page.
- **APIs:** `Notification` (`Notification.isSupported()`, `new Notification({...}).show()`), `ipcMain.handle`, `ipcRenderer.invoke`.
- **Where the code runs and why:** the *renderer* (`App.tsx`, in `handleAddToBasket`) only decides *when* and sends the ship name and new quantity; the *preload* exposes `notifyBasketAdded(name, quantity)`; the *main* process creates and shows the `Notification`, because the Electron `Notification` class belongs to the main process, and because the text shown to the OS is built there, not by the untrusted renderer.
- **IPC flow:** `notify:basket-added` — renderer → main, argument `{ name: string, quantity: number }`, returns `Promise<boolean>` (`true` if shown). Not sent when the item is already at the 5-unit maximum (nothing was added).
- **Validation:** `name` must be a non-empty string up to 60 characters, `quantity` an integer from 1 to 5; title and body template are fixed in the main process; `Notification.isSupported()` is checked first and `false` is returned when notifications are not available (e.g. headless Linux), and the UI keeps working.
- **Why not in a normal web app:** the Web Notifications API needs a permission prompt, is controlled by the browser, shows the browser's identity, and doesn't work when the page is closed; Electron's main-process notifications are native, tied to the app's identity (`appUserModelId` on Windows) and need no browser permission.

### Feature D — Native application menu and reverse IPC

- **Utility:** native menu with keyboard shortcuts (Hangar → Go to Catalog `Ctrl/Cmd+1`, Go to My Basket `Ctrl/Cmd+B`, Empty Basket `Ctrl/Cmd+Shift+Backspace`) plus role-based items (app, file, edit, window, zoom, reload…), as in any desktop application.
- **APIs:** `Menu.buildFromTemplate`, `Menu.setApplicationMenu`, menu `role`s, `BrowserWindow.getFocusedWindow`, `webContents.send`, `ipcRenderer.on` / `ipcRenderer.removeListener`, `contextBridge`.
- **Where the code runs and why:**
  - *Main* (`menu.cjs`): builds the menu, because menus are OS objects; the `click` handlers send events to the focused window.
  - *Preload*: `onMenuNavigate(callback)` and `onMenuEmptyBasket(callback)`; each registers an `ipcRenderer.on` listener and **returns a cleanup function** that removes it. `ipcRenderer` itself is not exposed, and the route received is checked against an allow-list (`catalog`, `basket`).
  - *Renderer* (`App.tsx`): a `useEffect` registers both listeners and returns a cleanup that calls them; the actions run real UI code (`navigate("/basket")`, `setBasket({})`).
- **IPC flow (main → renderer, one way, no return value):** `menu:navigate` with payload `"catalog"` or `"basket"`, and `menu:empty-basket` with no payload.
- **Validation:** channel names and payloads are fixed in the main process; the preload ignores any route outside the allow-list; menu actions do nothing if there is no focused window; DevTools toggling only exists in development.
- **Why not in a normal web app:** a web page can't create or replace the operating system's menu bar or register application-level accelerators; it can only draw HTML menus inside the page.

## Question 2 (Q2) – The Four Fundamental Security Defenses

- **`contextIsolation: true`** runs the preload script and the page in *separate JavaScript contexts* (separate global objects and prototypes). Prevents **prototype pollution / global tampering**: a malicious script in the page cannot overwrite built-ins that the preload uses, nor reach Electron or Node objects held by the preload.
- **`nodeIntegration: false`** removes `require`, `process`, `fs`… from the page. Prevents **XSS turning into remote code execution**: even if an attacker injects JavaScript into the renderer, it can't read files, spawn processes or load native modules. (In the app I verified `typeof require === "undefined"`.)
- **`sandbox: true`** runs the renderer in the Chromium OS-level sandbox with a restricted set of privileges (the preload only gets a limited subset of APIs). Prevents **exploits of the renderer itself** (memory corruption bugs in Chromium or in the rendering of hostile content) from gaining control of the user's machine.
- **`contextBridge`** (`exposeInMainWorld`) is the only crossing point between the isolated preload world and the page: it exposes a deliberately small, explicit API as frozen copies. Prevents **leaking privileged objects** into the page: only the functions listed are reachable (`loadBasket`, `saveBasket`, …), and arguments/returns are cloned rather than shared by reference.

**Why exposing all of `ipcRenderer`, or a generic `send(channel, data)` / `invoke(channel, data)`, is a serious vulnerability:** it hands the page *the whole IPC surface of the app*. An attacker who gets any script running in the renderer (XSS, a compromised dependency, an injected remote image/script) could call **any channel with any data**, including channels added in the future, and the main process cannot distinguish that from a legitimate call. Isolation would exist on paper only, because the page could directly use whatever privileged handlers exist in the main process (file access, process launching, …). With one function per action, the attack surface is limited to those actions, each with fixed channel names, typed arguments and validation in the main process (*principle of least privilege*). Passing `ipcRenderer` itself would also expose `on`/`removeListener` and event objects with the sender, which can leak main-process data.

## Question 3 (Q3) – Loading in Development vs. Production

- **`loadURL(url)`** loads a URL over a network protocol (`http://`, `https://`…). The page is served by a server, so the origin is `http://127.0.0.1:5173`, the browser's normal security model (origin, cookies, CORS) applies, and **hot reload** (HMR over WebSocket) works.
- **`loadFile(path)`** loads a **local HTML file** from disk with the `file://` protocol. No server is needed, the app works offline and the file travels inside the package (`app.asar`). Its origin is a file path, so absolute asset paths break (Vite needs `base: "./"`), `BrowserRouter` doesn't work (the app uses `HashRouter`), and Vite's HMR isn't available.

In the app lifecycle, `main.cjs` uses **`loadURL("http://127.0.0.1:5173")` in development** (`npm run dev`, `NODE_ENV=development`, Vite running with hot reload and DevTools) and **`loadFile(dist/index.html)` in production** (`npm run start` and the packaged executable, where the Vite build is read from inside the asar archive). The mode is selected with an environment variable set by `cross-env`, not by editing the code. The trusted-origin check for IPC uses the same two locations, so each mode accepts calls only from its own page.
