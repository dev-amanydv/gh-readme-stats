import { CacheEntry } from "../types";

const DEFAULT_TTL_MS = 6 * 60 * 60 * 1000;

const store = new Map<string, CacheEntry<unknown>>();

export function cacheGet<T>(key: string): T | null {
  const entry = store.get(key);
  if (!entry) return null;

  if (Date.now() > entry.expiry) {
    store.delete(key);
    return null;
  }

  return entry.data as T;
}

export function cacheSet<T>(
  key: string,
  data: T,
  ttlMs: number = DEFAULT_TTL_MS,
): void {
  if (store.size >= 500) {
    const oldestKey = store.keys().next().value;
    if (oldestKey !== undefined) {
      store.delete(oldestKey);
    }
  }

  store.set(key, {
    data,
    expiry: Date.now() + ttlMs,
  });
}

export function cacheHas(key: string): boolean {
  return cacheGet(key) !== null;
}

export function cacheClear(): void {
  store.clear();
}
