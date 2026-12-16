const path = require("node:path");
const { fileURLToPath } = require("node:url");

const isDev = process.env.NODE_ENV === "development";
const DEV_URL = "http://127.0.0.1:5173";
const PROD_FILE = path.join(__dirname, "..", "dist", "index.html");

/**
 * Returns true only if `url` points at our own renderer:
 * the Vite dev server (development) or dist/index.html (production).
 */
function isTrustedUrl(url) {
  if (typeof url !== "string") {
    return false;
  }
  try {
    const parsed = new URL(url);
    if (isDev) {
      return parsed.origin === new URL(DEV_URL).origin;
    }
    return parsed.protocol === "file:" && fileURLToPath(parsed) === PROD_FILE;
  } catch {
    return false;
  }
}

/** Every IPC handler calls this first: the renderer is untrusted code. */
function isTrustedSender(event) {
  const frame = event.senderFrame;
  return Boolean(frame) && isTrustedUrl(frame.url);
}

module.exports = { isDev, DEV_URL, PROD_FILE, isTrustedUrl, isTrustedSender };
