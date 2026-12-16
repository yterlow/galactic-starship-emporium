const { BrowserWindow, Menu } = require("electron");
const { isDev } = require("./security.cjs");

/** main -> renderer: only fixed channel names and fixed payloads are sent. */
function sendToFocusedWindow(channel, payload) {
  const win = BrowserWindow.getFocusedWindow();
  if (win) {
    win.webContents.send(channel, payload);
  }
}

function buildMenu() {
  const isMac = process.platform === "darwin";

  const template = [
    ...(isMac ? [{ role: "appMenu" }] : []),
    { role: "fileMenu" },
    { role: "editMenu" },
    {
      label: "Hangar",
      submenu: [
        {
          label: "Go to Catalog",
          accelerator: "CmdOrCtrl+1",
          click: () => sendToFocusedWindow("menu:navigate", "catalog"),
        },
        {
          label: "Go to My Basket",
          accelerator: "CmdOrCtrl+B",
          click: () => sendToFocusedWindow("menu:navigate", "basket"),
        },
        { type: "separator" },
        {
          label: "Empty Basket",
          accelerator: "CmdOrCtrl+Shift+Backspace",
          click: () => sendToFocusedWindow("menu:empty-basket"),
        },
      ],
    },
    {
      label: "View",
      submenu: [
        { role: "reload" },
        { role: "forceReload" },
        ...(isDev ? [{ role: "toggleDevTools" }] : []),
        { type: "separator" },
        { role: "resetZoom" },
        { role: "zoomIn" },
        { role: "zoomOut" },
        { type: "separator" },
        { role: "togglefullscreen" },
      ],
    },
    { role: "windowMenu" },
  ];

  return Menu.buildFromTemplate(template);
}

function setupApplicationMenu() {
  Menu.setApplicationMenu(buildMenu());
}

module.exports = { setupApplicationMenu };
