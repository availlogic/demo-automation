export interface EventContext<Env, P extends string, Data> {
  request: Request;
  functionPath: string;
  next: (input?: RequestInfo, init?: RequestInit) => Promise<Response>;
  params: Record<P, string | string[]>;
  data: Data;
  env: Env;
}

interface Env {
  RATE_LIMIT_MAX?: string;
  RATE_LIMIT_KV?: {
    get(key: string): Promise<string | null>;
    put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
  };
}

/**
 * Cloudflare Pages Functions Rate Limiting Middleware
 * 
 * Implements a Per-IP Sliding Window Log algorithm backed by Cloudflare KV.
 * 
 * Trade-offs & Limitations:
 * 1. Eventual Consistency: KV writes may take seconds to propagate across all edge locations,
 *    allowing small burst overages if requests hit different edge nodes.
 * 2. Non-atomic Operations: Concurrent requests from the same IP might read the same timestamp array,
 *    leading to slight overages under heavy parallel traffic.
 * These trade-offs are acceptable for abuse prevention while avoiding the complexity of Durable Objects.
 */
export async function onRequest(context: EventContext<Env, any, any>): Promise<Response> {
  const { request, env, next } = context;

  // Extract client IP solely via CF-Connecting-IP header to prevent spoofing
  const clientIp = request.headers.get('cf-connecting-ip') || '127.0.0.1';
  const kv = env.RATE_LIMIT_KV;

  if (kv) {
    try {
      const parsedMax = env.RATE_LIMIT_MAX ? parseInt(env.RATE_LIMIT_MAX, 10) : NaN;
      const limit = !isNaN(parsedMax) && parsedMax > 0 ? parsedMax : 20;

      const kvKey = `rate:${clientIp}`;
      const now = Date.now();
      const WINDOW_MS = 60 * 60 * 1000; // 1 hour sliding window (3600000ms)

      const raw = await kv.get(kvKey);
      let timestamps: number[] = [];
      if (raw) {
        try {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            timestamps = parsed;
          }
        } catch {
          timestamps = [];
        }
      }

      // Core cleanup mechanism: Filter out timestamps older than 1 hour (WINDOW_MS).
      // Executed on every request; does NOT rely on KV TTL for purging array entries.
      timestamps = timestamps.filter((ts) => typeof ts === 'number' && now - ts < WINDOW_MS);

      if (timestamps.length >= limit) {
        const oldestTs = timestamps[0] || now;
        const retryAfter = Math.max(1, Math.ceil((WINDOW_MS - (now - oldestTs)) / 1000));

        return new Response(
          JSON.stringify({
            success: false,
            error: `Rate limit exceeded. Maximum ${limit} classification requests allowed per hour.`,
            retryAfter,
          }),
          {
            status: 429,
            headers: {
              'Content-Type': 'application/json',
              'Retry-After': String(retryAfter),
              'Access-Control-Allow-Origin': '*',
            },
          }
        );
      }

      timestamps.push(now);

      // TTL Scope: expirationTtl (3600s) is strictly for recycling inactive keys from KV storage.
      // It does NOT govern array entry expiration (handled above by timestamp filter).
      await kv.put(kvKey, JSON.stringify(timestamps), { expirationTtl: 3600 });
    } catch (err) {
      // Fail-open strategy: Log KV error and proceed with request processing
      console.error('Rate limit KV error (failing open):', err);
    }
  }

  return await next();
}
