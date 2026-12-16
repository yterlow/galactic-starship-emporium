import items from "../data/items";

export type Basket = Record<number, number>;

export const MAX_ITEM_QUANTITY = 5;

const VALID_ITEM_IDS = new Set<number>(items.map((item) => item.id));

/**
 * Defensive validation of a basket received from outside the renderer
 * (the JSON file read by the main process): unknown ids and out-of-range
 * quantities are dropped.
 */
export function sanitizeBasket(raw: unknown): Basket {
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
    return {};
  }

  const sanitized: Basket = {};
  for (const [key, value] of Object.entries(raw)) {
    const id = Number(key);
    if (
      Number.isInteger(id) &&
      VALID_ITEM_IDS.has(id) &&
      typeof value === "number" &&
      Number.isInteger(value) &&
      value >= 1 &&
      value <= MAX_ITEM_QUANTITY
    ) {
      sanitized[id] = value;
    }
  }
  return sanitized;
}

export function getTotalBasketUnits(basket: Basket): number {
  return Object.values(basket).reduce((sum, quantity) => sum + quantity, 0);
}
