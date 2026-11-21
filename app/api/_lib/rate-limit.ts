type Bucket = number[];

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 3;
const MAX_BUCKETS = 5000;

const buckets = new Map<string, Bucket>();

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }

  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

export function checkRateLimit(key: string): {
  limited: boolean;
  retryAfterSeconds: number;
} {
  const now = Date.now();
  const recent = (buckets.get(key) ?? []).filter(
    (timestamp) => now - timestamp < WINDOW_MS,
  );

  if (recent.length >= MAX_REQUESTS) {
    const oldest = recent[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((WINDOW_MS - (now - oldest)) / 1000),
    );

    buckets.set(key, recent);
    return { limited: true, retryAfterSeconds };
  }

  recent.push(now);
  buckets.set(key, recent);

  if (buckets.size > MAX_BUCKETS) {
    for (const [bucketKey, timestamps] of buckets) {
      if (timestamps.every((timestamp) => now - timestamp >= WINDOW_MS)) {
        buckets.delete(bucketKey);
      }
    }
  }

  return { limited: false, retryAfterSeconds: 0 };
}
