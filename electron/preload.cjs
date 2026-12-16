const { contextBridge, ipcRenderer } = require("electron");

const NAVIGATE_ROUTES = new Set(["catalog", "basket"]);

/**
 * Subscribes to a main -> renderer event and returns a cleanup function.
 * ipcRenderer itself is never exposed to the web page.
 */
function subscribe(channel, listener) {
  ipcRenderer.on(channel, listener);
  return () => ipcRenderer.removeListener(channel, listener);
}

contextBridge.exposeInMainWorld("electronAPI", {
  versions: {
    chrome: process.versions.chrome,
    node: process.versions.node,
    electron: process.versions.electron,
  },
  getAppInfo: () => ipcRenderer.invoke("app:get-info"),
  loadBasket: () => ipcRenderer.invoke("basket:load"),
  saveBasket: (basket) => ipcRenderer.invoke("basket:save", basket),
  notifyBasketAdded: (name, quantity) =>
    ipcRenderer.invoke("notify:basket-added", { name, quantity }),
  onMenuNavigate: (callback) =>
    subscribe("menu:navigate", (_event, route) => {
      if (NAVIGATE_ROUTES.has(route)) {
        callback(route);
      }
    }),
  onMenuEmptyBasket: (callback) =>
    subscribe("menu:empty-basket", () => callback()),
});
