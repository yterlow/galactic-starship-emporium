const path = require("node:path");
const { app, BrowserWindow, shell } = require("electron");
const {
  isDev,
  DEV_URL,
  PROD_FILE,
  isTrustedUrl,
} = require("./security.cjs");
const { registerIpcHandlers } = require("./ipc.cjs");
const { setupApplicationMenu } = require("./menu.cjs");

const APP_ID = "com.galacticstarshipemporium.app";
const ICON_PATH = path.join(__dirname, "..", "build", "icon.png");

// Development and packaged builds keep separate data folders, so they never
// share the single-instance lock or the saved basket.
if (isDev) {
  app.setPath("userData", `${app.getPath("userData")} (Dev)`);
}

if (process.platform === "win32") {
  app.setAppUserModelId(APP_ID);
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 820,
    minWidth: 720,
    minHeight: 520,
    title: "Galactic Starship Emporium",
    icon: ICON_PATH,
    backgroundColor: "#02070d",
    show: false,
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      devTools: isDev,
    },
  });

  win.once("ready-to-show", () => win.show());

  // Keep the native title; React's <title> must not overwrite it.
  win.on("page-title-updated", (event) => event.preventDefault());

  // Navigation control: never leave the application itself.
  win.webContents.on("will-navigate", (event, url) => {
    if (!isTrustedUrl(url)) {
      event.preventDefault();
    }
  });

  // Popup control: no new Electron windows; only https links go to the browser.
  win.webContents.setWindowOpenHandler(({ url }) => {
    try {
      if (new URL(url).protocol === "https:") {
        shell.openExternal(url);
      }
    } catch {
      // Malformed URL: ignore.
    }
    return { action: "deny" };
  });

  if (isDev) {
    win.loadURL(DEV_URL);
    win.webContents.openDevTools({ mode: "detach" });
  } else {
    win.loadFile(PROD_FILE);
  }
}

const hasLock = app.requestSingleInstanceLock();

if (!hasLock) {
  app.quit();
} else {
  app.on("second-instance", () => {
    const [win] = BrowserWindow.getAllWindows();
    if (win) {
      if (win.isMinimized()) {
        win.restore();
      }
      win.focus();
    }
  });

  app.whenReady().then(() => {
    registerIpcHandlers();
    setupApplicationMenu();
    createWindow();

    app.on("activate", () => {
      if (BrowserWindow.getAllWindows().length === 0) {
        createWindow();
      }
    });
  });

  app.on("window-all-closed", () => {
    if (process.platform !== "darwin") {
      app.quit();
    }
  });
}
