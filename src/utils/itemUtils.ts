import items from "../data/items";

const WIKIMEDIA_BASE = "https://upload.wikimedia.org/wikipedia";
const LOST_IN_SPACE_IMAGE_URL =
  "https://upload.wikimedia.org/wikipedia/commons/b/b2/Death_Star_Free.png";

const IMAGE_PATH_BY_ID: Record<number, string> = Object.fromEntries(
  items.map((item) => [item.id, item.imagePath])
);

export function getImageUrl(id: number): string {
  const imagePath = IMAGE_PATH_BY_ID[id];
  if (!imagePath) {
    return LOST_IN_SPACE_IMAGE_URL;
  }
  return `${WIKIMEDIA_BASE}/${imagePath}`;
}

export function getNotFoundImageUrl(): string {
  return LOST_IN_SPACE_IMAGE_URL;
}

export function formatItemId(id: number): string {
  return `#${String(id).padStart(3, "0")}`;
}

export function formatPrice(price: number): string {
  return `${price.toLocaleString("en-US")} credits`;
}
