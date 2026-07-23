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

The single backend persistence mechanism is **Cloudflare KV**, used strictly for enforcing per-IP rate limits to protect Anthropic API quotas.

### 2.1 KV Namespace Configuration

- **Binding Name**: `RATE_LIMIT_KV`
- **Environment**: Cloudflare Pages / Workers global edge network
- **Wrangler Definition**:
  ```toml
  [[kv_namespaces]]
  binding = "RATE_LIMIT_KV"
  id = "<CLOUDFLARE_KV_NAMESPACE_ID>"
  ```

### 2.2 Key Schema & Value Lifecycle

| Property | Specification | Example |
| :--- | :--- | :--- |
| **Key Pattern** | `rate:{client_ip}` | `rate:203.0.113.195` |
| **Value Format** | ASCII String (Integer counter) | `"5"` |
| **Time-To-Live (TTL)** | `3600` seconds (1 hour) | Auto-expiring KV key |
| **Access Pattern** | Read before request execution, Write (increment) on successful validation | Read: 1 KV GET, Write: 1 KV PUT |

### 2.3 Middleware Execution Algorithm

```typescript
export async function onRequest(context: EventContext<Env, any, Record<string, unknown>>) {
  const { request, env } = context;
  const clientIp = request.headers.get('cf-connecting-ip') || '127.0.0.1';
  const kvKey = `rate:${clientIp}`;
  
  // Read current count from KV
  const rawCount = await env.RATE_LIMIT_KV.get(kvKey);
  const currentCount = rawCount ? parseInt(rawCount, 10) : 0;
  
  const MAX_REQUESTS = parseInt(env.RATE_LIMIT_MAX_REQUESTS || '20', 10);
  const WINDOW_SECONDS = parseInt(env.RATE_LIMIT_WINDOW_SECONDS || '3600', 10);

  if (currentCount >= MAX_REQUESTS) {
    return new Response(
      JSON.stringify({
        error: "Demo rate limit exceeded. You can make up to 20 requests per hour.",
        code: "RATE_LIMIT_EXCEEDED",
        retryAfter: WINDOW_SECONDS
      }),
      {
        status: 429,
        headers: {
          'Content-Type': 'application/json',
          'Retry-After': WINDOW_SECONDS.toString()
        }
      }
    );
  }

  // Increment counter with TTL reset
  await env.RATE_LIMIT_KV.put(kvKey, (currentCount + 1).toString(), {
    expirationTtl: WINDOW_SECONDS
  });

  return context.next();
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
