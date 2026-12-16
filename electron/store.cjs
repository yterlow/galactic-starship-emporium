const fs = require("node:fs/promises");
const path = require("node:path");
const { app } = require("electron");

const MAX_ITEM_QUANTITY = 5;
const MAX_DISTINCT_ITEMS = 500;
const STORE_FILE_NAME = "basket.json";

function getStorePath() {
  return path.join(app.getPath("userData"), STORE_FILE_NAME);
}

/**
 * Strict schema validation. A valid basket is a plain object whose keys are
 * positive integer item ids and whose values are integers in 1..MAX_ITEM_QUANTITY.
 * Returns the sanitized basket, or null when the data does not match the schema.
 */
function validateBasket(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return null;
  }
  const entries = Object.entries(value);
  if (entries.length > MAX_DISTINCT_ITEMS) {
    return null;
  }
  const basket = {};
  for (const [key, quantity] of entries) {
    const id = Number(key);
    if (
      !/^[1-9]\d{0,8}$/.test(key) ||
      !Number.isInteger(id) ||
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > MAX_ITEM_QUANTITY
    ) {
      return null;
    }
    basket[id] = quantity;
  }
  return basket;
}

/** Reads the basket from disk; missing, unreadable or corrupted files give {}. */
async function readBasket() {
  try {
    const raw = await fs.readFile(getStorePath(), "utf-8");
    const parsed = JSON.parse(raw);
    return validateBasket(parsed) ?? {};
  } catch {
    return {};
  }
}

/** Validates then writes atomically (temp file + rename). Returns success. */
async function writeBasket(candidate) {
  const basket = validateBasket(candidate);
  if (basket === null) {
    return false;
  }
  const target = getStorePath();
  const temp = `${target}.tmp`;
  try {
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.writeFile(temp, JSON.stringify(basket), "utf-8");
    await fs.rename(temp, target);
    return true;
  } catch {
    return false;
  }
}

module.exports = { MAX_ITEM_QUANTITY, validateBasket, readBasket, writeBasket };
