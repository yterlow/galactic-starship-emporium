const { app, ipcMain, Notification } = require("electron");
const { isTrustedSender } = require("./security.cjs");
const { MAX_ITEM_QUANTITY, readBasket, writeBasket } = require("./store.cjs");

const MAX_NAME_LENGTH = 60;

/** Wraps a handler so it is only served to our own renderer. */
function handleTrusted(channel, handler) {
  ipcMain.handle(channel, (event, ...args) => {
    if (!isTrustedSender(event)) {
      throw new Error(`Rejected IPC call on "${channel}" from untrusted origin.`);
    }
    return handler(...args);
  });
}

function isValidShipName(value) {
  return (
    typeof value === "string" &&
    value.trim().length > 0 &&
    value.length <= MAX_NAME_LENGTH
  );
}

function registerIpcHandlers() {
  // Least privilege: only the data the UI needs, nothing more.
  handleTrusted("app:get-info", () => ({
    name: app.getName(),
    version: app.getVersion(),
    platform: process.platform,
  }));

  handleTrusted("basket:load", () => readBasket());

  handleTrusted("basket:save", (basket) => writeBasket(basket));

  handleTrusted("notify:basket-added", (payload) => {
    if (typeof payload !== "object" || payload === null) {
      return false;
    }
    const { name, quantity } = payload;
    if (
      !isValidShipName(name) ||
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > MAX_ITEM_QUANTITY
    ) {
      return false;
    }
    if (!Notification.isSupported()) {
      return false;
    }
    new Notification({
      title: "Hangar updated",
      body: `${name.trim()} added to your basket (${quantity} ${
        quantity === 1 ? "unit" : "units"
      }).`,
      silent: true,
    }).show();
    return true;
  });
}

module.exports = { registerIpcHandlers };
