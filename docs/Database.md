# Database & Data Model Specification
## AI Email Classification & Automation Routing Simulator (Workflow Simulator)

**Document Status**: Baseline / Implementation-Ready (v1.0)  
**Associated Documents**: [PRD.md](file:///Users/victorxu/projects/demo-automation/docs/PRD.md), [Architecture.md](file:///Users/victorxu/projects/demo-automation/docs/Architecture.md), [API_Spec.md](file:///Users/victorxu/projects/demo-automation/docs/API_Spec.md)

---

## 1. Storage & Data Architecture Paradigm

Per the approved PRD Non-Goals and Constraints, the Workflow Simulator is designed as an **ephemeral, stateless demonstration application**. It intentionally operates **without a persistent relational database** (PostgreSQL, MySQL, SQLite) or document database (MongoDB, DynamoDB).

This architectural choice yields three critical advantages:
1. **Zero Data Storage Guarantee**: Ensures complete privacy compliance (GDPR/CCPA); no customer-submitted email text or PII is persisted.
2. **Sub-10ms Edge Overhead**: Eliminates database connection pooling, cold-start latency, and regional network hops.
3. **Zero Maintenance Burden**: Removes database migrations, backup management, and storage billing overhead.

---

## 2. Distributed Key-Value Store (Cloudflare KV)

The single backend persistence mechanism is **Cloudflare KV**, used strictly for enforcing per-IP sliding window rate limits to protect Anthropic API quotas.

### 2.1 KV Namespace Configuration

- **Binding Name**: `RATE_LIMIT_KV`
- **Environment**: Cloudflare Pages / Workers global edge network
- **Wrangler Definition**:
  ```toml
  [[kv_namespaces]]
  binding = "RATE_LIMIT_KV"
  id = "<CLOUDFLARE_KV_NAMESPACE_ID>"
  ```

### 2.2 Key Schema & Value Lifecycle (Sliding Window Log)

| Property | Specification | Example |
| :--- | :--- | :--- |
| **Key Pattern** | `rate:{client_ip}` (Extracted via `CF-Connecting-IP` header only) | `rate:203.0.113.195` |
| **Value Format** | JSON Array of millisecond timestamps | `"[1721970000000, 1721971200000]"` |
| **Time-To-Live (TTL)** | `3600` seconds (1 hour) | Auto-recycling for inactive IP keys |
| **Access Pattern** | Read timestamp array, filter in-memory (`now - ts < 3600000`), verify count `< RATE_LIMIT_MAX`, push `now`, write back | Read: 1 KV GET, Write: 1 KV PUT (skipped on HTTP 429) |

### 2.3 Key Principles: TTL vs. Array Filtering

- **`expirationTtl` (3600s)**: Controls the lifetime of the **entire KV key**. If an IP produces no new requests within 3600s, Cloudflare physically purges the key to reclaim storage. It does **not** filter individual timestamps inside the array.
- **Timestamp Array Filtering (`timestamps.filter(...)`)**: The **only** mechanism for purging expired timestamps (older than 1 hour / 3,600,000 ms). Executed dynamically on **every request**.
- **Fail-Open Strategy**: If `RATE_LIMIT_KV` throws an exception (e.g. KV cluster degradation), the middleware catches the error, logs it (`console.error`), and passes the request through (`next()`) to ensure edge availability.

### 2.4 Known Trade-offs & Limitations

1. **Eventual Consistency**: KV writes take seconds to propagate globally across Cloudflare edge nodes. Concurrent requests hitting different PoPs might be evaluated against slightly stale arrays, allowing minor transient overages.
2. **Non-Atomic Concurrency**: Parallel requests from the same IP at the exact same millisecond might read the same timestamp array and bypass the threshold momentarily.
These trade-offs are acceptable for public demo abuse mitigation without incurring the overhead/cost of Durable Objects.

### 2.5 Middleware Execution Algorithm

```typescript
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
          if (Array.isArray(parsed)) timestamps = parsed;
        } catch {
          timestamps = [];
        }
      }

      // Core cleanup mechanism: Filter out timestamps older than 1 hour (WINDOW_MS)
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

      // expirationTtl (3600s) recycles inactive keys, filter() handles array entry expiration
      await kv.put(kvKey, JSON.stringify(timestamps), { expirationTtl: 3600 });
    } catch (err) {
      // Fail-open strategy
      console.error('Rate limit KV error (failing open):', err);
    }
  }

  return await next();
}
```

---

## 3. Application Data Models (TypeScript Definitions)

All application data structures are defined in `src/types/index.ts` and shared across the React SPA components and edge function handlers.

```typescript
/**
 * Represents a pre-loaded customer email scenario in the inbox library.
 */
export interface EmailScenario {
  id: string;
  title: string;
  sender: string;
  subject: string;
  body: string;
  badge: 'High' | 'Medium' | 'Low' | 'Urgent';
  intentHint: string;
}

/**
 * Valid intent classifications output by the AI LLM engine.
 */
export type IntentType = 
  | 'Product Inquiry'
  | 'Refund Request'
  | 'Complaint'
  | 'Order Status'
  | 'Technical Support'
  | 'Partnership Inquiry'
  | 'General Feedback'
  | 'Appointment Request';

/**
 * Priority levels assigned by the AI LLM engine.
 */
export type PriorityLevel = 'low' | 'medium' | 'high' | 'urgent';

/**
 * Sentiment analysis state detected in the email body.
 */
export type SentimentType = 'positive' | 'neutral' | 'frustrated' | 'angry';

/**
 * Target department assigned for email routing.
 */
export type DepartmentType = 
  | 'Sales'
  | 'Customer Support'
  | 'Technical Team'
  | 'Management'
  | 'Partnerships';

/**
 * Structured metadata extracted from the customer email.
 */
export interface ClassificationMetadata {
  intent: IntentType;
  intentConfidence: number; // Value between 0.0 and 1.0
  priority: PriorityLevel;
  sentiment: SentimentType;
  department: DepartmentType;
  tags: string[];
}

/**
 * Complete classification payload returned by the edge API.
 */
export interface ClassificationResult {
  classification: ClassificationMetadata;
  suggestedReply: string;
  reasoning: string;
}

/**
 * Timestamped audit log milestone entry for UI animation.
 */
export interface AuditLogEntry {
  timestamp: string; // e.g. "00:00", "00:12"
  label: string;     // e.g. "Email received & payload validated"
  status: 'completed' | 'processing' | 'pending';
}

/**
 * Global UI execution state for the single page app.
 */
export interface AppState {
  activeTab: 'sample' | 'custom';
  selectedScenarioId: string | null;
  customEmail: {
    sender: string;
    subject: string;
    body: string;
  };
  executionState: 'idle' | 'loading' | 'success' | 'error';
  classificationResult: ClassificationResult | null;
  errorMessage: string | null;
  isRateLimited: boolean;
}
```

---

## 4. Static Pre-Loaded Scenario Data Dictionary

The 6 pre-loaded scenarios are defined in `src/data/sampleEmails.ts`.

| ID | Title | Intent Category | Default Priority | Sender | Subject | Body Excerpt |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `email-1` | Refund Request | Refund Request | High | `sarah.chen@example.com` | Broken product - need refund ASAP | "I ordered a wireless keyboard (Order #NM-20267812) last week..." |
| `email-2` | Product Inquiry | Product Inquiry | Low | `james.wilson@example.com` | Question about the UltraScreen 27" monitor | "I'm considering purchasing your UltraScreen 27" monitor..." |
| `email-3` | Urgent Complaint | Complaint | Urgent | `maria.lopez@example.com` | THIRD time contacting you about wrong delivery | "This is my THIRD email about this issue. I ordered a laptop stand..." |
| `email-4` | Partnership Inquiry | Partnership Inquiry | Medium | `david.park@techpartners.io` | Potential distribution partnership | "I'm the Business Development Manager at TechPartners..." |
| `email-5` | Order Status | Order Status | Low | `emma.thompson@example.com` | Where is my order? | "I placed an order 5 days ago (Order #NM-20269234)..." |
| `email-6` | Technical Support | Technical Support | Medium | `alex.kumar@example.com` | SmartHome Hub won't connect to WiFi after update | "My SmartHome Hub (Model SH-200) was working fine until..." |
