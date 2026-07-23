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

export async function onRequest(context: EventContext<Env, any, any>): Promise<Response> {
  const { request, env, next } = context;

  // Extract client IP address
  const clientIp =
    request.headers.get('cf-connecting-ip') ||
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    '127.0.0.1';

  const kv = env.RATE_LIMIT_KV;

  if (kv) {
    const parsedMax = env.RATE_LIMIT_MAX ? parseInt(env.RATE_LIMIT_MAX, 10) : NaN;
    const maxRequests = !isNaN(parsedMax) && parsedMax > 0 ? parsedMax : 20;

    const kvKey = `rate:${clientIp}`;
    const currentCountStr = await kv.get(kvKey);
    const currentCount = currentCountStr ? parseInt(currentCountStr, 10) : 0;

    if (currentCount >= maxRequests) {
      return new Response(
        JSON.stringify({
          success: false,
          error: `Rate limit exceeded. Maximum ${maxRequests} classification requests allowed per hour.`,
          retryAfter: 3600,
        }),
        {
          status: 429,
          headers: {
            'Content-Type': 'application/json',
            'Retry-After': '3600',
            'Access-Control-Allow-Origin': '*',
          },
        }
      );
    }

    const nextCount = currentCount + 1;
    await kv.put(kvKey, nextCount.toString(), { expirationTtl: 3600 });
  }

  return await next();
}
