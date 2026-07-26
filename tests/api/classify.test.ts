import { describe, it, expect, vi } from 'vitest';
import { onRequestPost } from '../../functions/api/classify';
import { onRequest as middleware } from '../../functions/api/_middleware';

describe('Edge API Middleware (Rate Limiting)', () => {
  it('allows requests under the 20 request/hour threshold (stores timestamp array)', async () => {
    const now = 1700000000000;
    vi.spyOn(Date, 'now').mockReturnValue(now);

    const initialTimestamps = [now - 10000, now - 5000];
    const mockKv = {
      get: vi.fn().mockImplementation(async () => JSON.stringify(initialTimestamps)),
      put: vi.fn().mockImplementation(async () => undefined),
    };

    const mockEvent = {
      request: new Request('https://automation.availlogic.com/api/classify', {
        headers: { 'cf-connecting-ip': '192.168.1.1' },
      }),
      env: { RATE_LIMIT_KV: mockKv },
      next: vi.fn().mockResolvedValue(new Response('OK', { status: 200 })),
    } as any;

    const response = await middleware(mockEvent);
    expect(response.status).toBe(200);
    expect(mockKv.put).toHaveBeenCalledWith(
      'rate:192.168.1.1',
      JSON.stringify([...initialTimestamps, now]),
      expect.objectContaining({ expirationTtl: 3600 })
    );

    vi.restoreAllMocks();
  });

  it('filters out timestamps older than 1 hour (3600000ms)', async () => {
    const now = 1700000000000;
    vi.spyOn(Date, 'now').mockReturnValue(now);

    // 20 timestamps: 18 older than 1 hour (now - 3600001), 2 recent
    const oldTimestamps = Array.from({ length: 18 }, (_, i) => now - 3600001 - i * 1000);
    const recentTimestamps = [now - 10000, now - 5000];
    const storedTimestamps = [...oldTimestamps, ...recentTimestamps];

    const mockKv = {
      get: vi.fn().mockImplementation(async () => JSON.stringify(storedTimestamps)),
      put: vi.fn().mockImplementation(async () => undefined),
    };

    const mockEvent = {
      request: new Request('https://automation.availlogic.com/api/classify', {
        headers: { 'cf-connecting-ip': '192.168.1.1' },
      }),
      env: { RATE_LIMIT_KV: mockKv },
      next: vi.fn().mockResolvedValue(new Response('OK', { status: 200 })),
    } as any;

    const response = await middleware(mockEvent);
    expect(response.status).toBe(200);
    // After filtering out old timestamps, length was 2, now becomes 3
    expect(mockKv.put).toHaveBeenCalledWith(
      'rate:192.168.1.1',
      JSON.stringify([...recentTimestamps, now]),
      expect.objectContaining({ expirationTtl: 3600 })
    );

    vi.restoreAllMocks();
  });

  it('returns HTTP 429 when rate limit threshold (20 req/hr default) is breached', async () => {
    const now = 1700000000000;
    vi.spyOn(Date, 'now').mockReturnValue(now);

    // 20 active timestamps in window; oldest is (now - 1800000 ms = 30 mins ago)
    const oldestTs = now - 1800000;
    const activeTimestamps = Array.from({ length: 20 }, (_, i) => oldestTs + i * 1000);

    const mockKv = {
      get: vi.fn().mockResolvedValue(JSON.stringify(activeTimestamps)),
      put: vi.fn(),
    };

    const mockEvent = {
      request: new Request('https://automation.availlogic.com/api/classify', {
        headers: { 'cf-connecting-ip': '192.168.1.1' },
      }),
      env: { RATE_LIMIT_KV: mockKv },
      next: vi.fn(),
    } as any;

    const response = await middleware(mockEvent);
    expect(response.status).toBe(429);

    const json = await response.json();
    expect(json.success).toBe(false);
    expect(json.error).toContain('Rate limit exceeded');
    expect(json.error).toContain('20 classification requests allowed per hour');
    // Expected retryAfter: Math.ceil((3600000 - 1800000) / 1000) = 1800
    expect(json.retryAfter).toBe(1800);
    expect(response.headers.get('Retry-After')).toBe('1800');
    expect(mockKv.put).not.toHaveBeenCalled();

    vi.restoreAllMocks();
  });

  it('allows requests up to custom RATE_LIMIT_MAX when specified in env', async () => {
    const now = 1700000000000;
    vi.spyOn(Date, 'now').mockReturnValue(now);

    const activeTimestamps = Array.from({ length: 20 }, (_, i) => now - (i + 1) * 1000);
    const mockKv = {
      get: vi.fn().mockImplementation(async () => JSON.stringify(activeTimestamps)),
      put: vi.fn().mockImplementation(async () => undefined),
    };

    const mockEvent = {
      request: new Request('https://automation.availlogic.com/api/classify', {
        headers: { 'cf-connecting-ip': '192.168.1.1' },
      }),
      env: { RATE_LIMIT_KV: mockKv, RATE_LIMIT_MAX: '50' },
      next: vi.fn().mockResolvedValue(new Response('OK', { status: 200 })),
    } as any;

    const response = await middleware(mockEvent);
    expect(response.status).toBe(200);
    expect(mockKv.put).toHaveBeenCalled();

    vi.restoreAllMocks();
  });

  it('returns HTTP 429 when custom RATE_LIMIT_MAX is breached', async () => {
    const now = 1700000000000;
    vi.spyOn(Date, 'now').mockReturnValue(now);

    const activeTimestamps = Array.from({ length: 50 }, (_, i) => now - (i + 1) * 1000);
    const mockKv = {
      get: vi.fn().mockResolvedValue(JSON.stringify(activeTimestamps)),
      put: vi.fn(),
    };

    const mockEvent = {
      request: new Request('https://automation.availlogic.com/api/classify', {
        headers: { 'cf-connecting-ip': '192.168.1.1' },
      }),
      env: { RATE_LIMIT_KV: mockKv, RATE_LIMIT_MAX: '50' },
      next: vi.fn(),
    } as any;

    const response = await middleware(mockEvent);
    expect(response.status).toBe(429);

    const json = await response.json();
    expect(json.success).toBe(false);
    expect(json.error).toContain('Rate limit exceeded');
    expect(json.error).toContain('50 classification requests allowed per hour');

    vi.restoreAllMocks();
  });

  it('falls back to default 20 if RATE_LIMIT_MAX is invalid string', async () => {
    const now = 1700000000000;
    vi.spyOn(Date, 'now').mockReturnValue(now);

    const activeTimestamps = Array.from({ length: 20 }, (_, i) => now - (i + 1) * 1000);
    const mockKv = {
      get: vi.fn().mockResolvedValue(JSON.stringify(activeTimestamps)),
      put: vi.fn(),
    };

    const mockEvent = {
      request: new Request('https://automation.availlogic.com/api/classify', {
        headers: { 'cf-connecting-ip': '192.168.1.1' },
      }),
      env: { RATE_LIMIT_KV: mockKv, RATE_LIMIT_MAX: 'invalid-num' },
      next: vi.fn(),
    } as any;

    const response = await middleware(mockEvent);
    expect(response.status).toBe(429);

    const json = await response.json();
    expect(json.error).toContain('20 classification requests allowed per hour');

    vi.restoreAllMocks();
  });

  it('fails open when RATE_LIMIT_KV throws an error', async () => {
    const mockKv = {
      get: vi.fn().mockRejectedValue(new Error('KV cluster unreachable')),
      put: vi.fn(),
    };

    const mockEvent = {
      request: new Request('https://automation.availlogic.com/api/classify', {
        headers: { 'cf-connecting-ip': '192.168.1.1' },
      }),
      env: { RATE_LIMIT_KV: mockKv },
      next: vi.fn().mockResolvedValue(new Response('OK', { status: 200 })),
    } as any;

    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    const response = await middleware(mockEvent);
    expect(response.status).toBe(200);
    expect(mockEvent.next).toHaveBeenCalled();
    expect(consoleSpy).toHaveBeenCalledWith(
      expect.stringContaining('Rate limit KV error'),
      expect.any(Error)
    );

    consoleSpy.mockRestore();
  });

  it('uses CF-Connecting-IP header and ignores X-Forwarded-For', async () => {
    const now = 1700000000000;
    vi.spyOn(Date, 'now').mockReturnValue(now);

    const mockKv = {
      get: vi.fn().mockResolvedValue(null),
      put: vi.fn().mockResolvedValue(undefined),
    };

    const mockEvent = {
      request: new Request('https://automation.availlogic.com/api/classify', {
        headers: {
          'cf-connecting-ip': '203.0.113.195',
          'x-forwarded-for': '10.0.0.1, 192.168.1.1',
        },
      }),
      env: { RATE_LIMIT_KV: mockKv },
      next: vi.fn().mockResolvedValue(new Response('OK', { status: 200 })),
    } as any;

    const response = await middleware(mockEvent);
    expect(response.status).toBe(200);
    expect(mockKv.put).toHaveBeenCalledWith(
      'rate:203.0.113.195',
      JSON.stringify([now]),
      expect.anything()
    );

    vi.restoreAllMocks();
  });
});

describe('Edge API Handler (/api/classify)', () => {
  it('returns HTTP 400 when request body is missing or empty emailContent', async () => {
    const mockContext = {
      request: new Request('https://automation.availlogic.com/api/classify', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ emailContent: '   ' }),
      }),
      env: {},
    } as any;

    const response = await onRequestPost(mockContext);
    expect(response.status).toBe(400);

    const json = await response.json();
    expect(json.success).toBe(false);
    expect(json.error).toContain('emailContent is required');
  });

  it('returns HTTP 400 when emailContent exceeds 2000 characters limit', async () => {
    const longText = 'a'.repeat(2001);
    const mockContext = {
      request: new Request('https://automation.availlogic.com/api/classify', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ emailContent: longText }),
      }),
      env: {},
    } as any;

    const response = await onRequestPost(mockContext);
    expect(response.status).toBe(400);

    const json = await response.json();
    expect(json.success).toBe(false);
    expect(json.error).toContain('exceeds maximum allowed length of 2000 characters');
  });

  it('uses LLM_API_KEY from environment variables when invoking upstream LLM', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(
        JSON.stringify({
          content: [
            {
              text: JSON.stringify({
                intent: 'Product Inquiry',
                confidenceScore: 95,
                priority: 'low',
                sentiment: 'positive',
                department: 'Sales',
                tags: ['info'],
                suggestedReply: 'Hello, thanks for reaching out.',
                reasoning: 'General question about product features.',
              }),
            },
          ],
        }),
        { status: 200 }
      )
    );

    const mockContext = {
      request: new Request('https://automation.availlogic.com/api/classify', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ emailContent: 'Tell me more about your pricing.' }),
      }),
      env: { LLM_API_KEY: 'test-llm-api-key-123' },
    } as any;

    const response = await onRequestPost(mockContext);
    expect(response.status).toBe(200);
    expect(fetchSpy).toHaveBeenCalledWith(
      'https://api.anthropic.com/v1/messages',
      expect.objectContaining({
        headers: expect.objectContaining({
          'x-api-key': 'test-llm-api-key-123',
        }),
      })
    );

    fetchSpy.mockRestore();
  });

  it('uses custom LLM_BASE_URL and LLM_MODEL_NAME when provided in env', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(
        JSON.stringify({
          content: [
            {
              text: JSON.stringify({
                intent: 'Technical Support',
                confidenceScore: 90,
                priority: 'medium',
                sentiment: 'neutral',
                department: 'Technical Team',
                tags: ['custom'],
                suggestedReply: 'Support response.',
                reasoning: 'Custom model response.',
              }),
            },
          ],
        }),
        { status: 200 }
      )
    );

    const mockContext = {
      request: new Request('https://automation.availlogic.com/api/classify', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ emailContent: 'API returning 500 error.' }),
      }),
      env: {
        LLM_API_KEY: 'test-key',
        LLM_BASE_URL: 'https://custom-llm.example.com/v1/messages',
        LLM_MODEL_NAME: 'custom-claude-model-v2',
      },
    } as any;

    const response = await onRequestPost(mockContext);
    expect(response.status).toBe(200);
    expect(fetchSpy).toHaveBeenCalledWith(
      'https://custom-llm.example.com/v1/messages',
      expect.objectContaining({
        body: expect.stringContaining('"model":"custom-claude-model-v2"'),
      })
    );

    fetchSpy.mockRestore();
  });
});


