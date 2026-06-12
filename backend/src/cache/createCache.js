import { LRUCache } from 'lru-cache';

export function createCache({ maxSize, ttlMs }) {
  return new LRUCache({
    max: maxSize,
    ttl: ttlMs,
    updateAgeOnGet: false,
  });
}
