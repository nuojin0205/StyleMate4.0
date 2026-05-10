import type { BodyMeasurements, WardrobeItem } from "../types";

const KEY_ITEMS = "stylemate_wardrobe";
const KEY_BODY = "stylemate_body";
const KEY_RATINGS = "stylemate_ratings_count";

export function loadWardrobe(): WardrobeItem[] {
  try {
    const raw = localStorage.getItem(KEY_ITEMS);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as WardrobeItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveWardrobe(items: WardrobeItem[]): void {
  localStorage.setItem(KEY_ITEMS, JSON.stringify(items));
}

export function loadBody(): BodyMeasurements {
  try {
    const raw = localStorage.getItem(KEY_BODY);
    if (!raw) return {};
    return JSON.parse(raw) as BodyMeasurements;
  } catch {
    return {};
  }
}

export function saveBody(body: BodyMeasurements): void {
  localStorage.setItem(KEY_BODY, JSON.stringify(body));
}

export function incrementRatingSubmissions(): number {
  const n = Number(localStorage.getItem(KEY_RATINGS) || "0") + 1;
  localStorage.setItem(KEY_RATINGS, String(n));
  return n;
}

export function getRatingCount(): number {
  return Number(localStorage.getItem(KEY_RATINGS) || "0");
}
