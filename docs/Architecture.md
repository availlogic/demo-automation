# Technical Architecture Document
## AI Email Classification & Automation Routing Simulator (Workflow Simulator)

**Document Status**: Baseline / Implementation-Ready (v1.0)  
**Target Domain**: `automation.availlogic.com`  
**Parent Brand**: AvailLogic (`availlogic.com`)  
**Associated Documents**: [PRD.md](file:///Users/victorxu/projects/demo-automation/docs/PRD.md), [API_Spec.md](file:///Users/victorxu/projects/demo-automation/docs/API_Spec.md), [Database.md](file:///Users/victorxu/projects/demo-automation/docs/Database.md), [Constraints.md](file:///Users/victorxu/projects/demo-automation/docs/Constraints.md)

---

## 1. Executive Summary & Objectives

The **Workflow Simulator** is a high-performance, real-time single-page web application (SPA) paired with a serverless edge backend. Designed as an ungated B2B proof-of-value platform for AvailLogic’s Business Automation practice, the architecture enables prospective clients to evaluate AI email triage and draft generation in real time with sub-2-second end-to-end latency.

The system is architected around three core pillars:
1. **Zero-Latency Client Experience**: A lightweight Vite + React 18 + TypeScript SPA styled with Tailwind CSS (light mode palette), delivering sub-1.0s initial load and immediate visual feedback.
2. **Serverless Edge Triage Pipeline**: A Cloudflare Pages Function (`/api/classify`) orchestrating direct HTTPS communication with the Anthropic Claude API using structured JSON output schemas.
3. **Abuse Mitigation & Zero-Persistence**: Distributed IP-based rate limiting via Cloudflare KV without persisting any customer email text or PII.

---

## 2. System Architecture Overview

```mermaid
graph TD
    User[Client Browser / Site Visitor] -->|HTTPS GET /| CDN[Cloudflare Edge Network / CDN]
    CDN -->|Serve Static SPA Assets| User
    User -->|HTTPS POST /api/classify| EdgeFn[Cloudflare Pages Function: /api/classify]
    
    subgraph Cloudflare Serverless Edge Environment
        EdgeFn -->|1. Validate Rate Limit| Middleware[_middleware.ts]
        Middleware <-->|Read / Increment Counter| KV[(Cloudflare KV: RATE_LIMIT_KV)]
        EdgeFn -->|2. Validate Request Payload| Validator[Payload Validator]
        EdgeFn -->|3. Forward Prompt| LLMClient[Anthropic API Client]
    end
    
    LLMClient -->|HTTPS POST /v1/messages| Anthropic[Anthropic Claude API Endpoint]
    Anthropic -->|Structured JSON Response| LLMClient
    LLMClient -->|Parse & Return Payload| User
```

---

## 3. Technology Stack & Component Matrix

| Layer | Technology | Version / Spec | Responsibility |
| :--- | :--- | :--- | :--- |
| **Frontend Framework** | React | `18.3.x` | UI Component render tree and local state management. |
| **Build Tool & Bundler** | Vite | `5.x` | Fast HMR, TypeScript compilation, asset bundling (`dist`). |
| **Language** | TypeScript | `5.x` (Strict) | Static typing across frontend components and edge handlers. |
| **Styling Engine** | Tailwind CSS | `3.4.x` | Atomic, utility-first light-mode design system. |
| **Serverless Runtime** | Cloudflare Pages Functions | Node.js 20.x compatibility | Edge API handler (`functions/api/classify.ts`). |
| **Rate Limit Store** | Cloudflare KV | Distributed KV | Key-value storage for IP request tracking. |
| **AI LLM Inference** | Anthropic API | Claude Sonnet (`claude-sonnet-4-20250514`) | Real-time intent classification, routing, & reply drafting. |

---

## 4. Module Decomposition & Component Responsibilities

The codebase is organized into modular layers with clear boundaries and minimal coupling.

```
automation-demo/
├── src/
│   ├── App.tsx                  # Root layout & state orchestrator
│   ├── main.tsx                 # Application entry point
│   ├── index.css                # Tailwind directives & CSS custom variables
│   ├── components/              # Isolated UI components
│   │   ├── Topbar.tsx           # AvailLogic brand header & navigation links
│   │   ├── IntroBanner.tsx      # Demo headline & value proposition banner
│   │   ├── EmailInbox.tsx       # Tabbed container for sample & custom email input
│   │   ├── EmailItem.tsx        # Individual pre-loaded email scenario card
│   │   ├── CustomEmailForm.tsx  # Interactive custom email input workbench
│   │   ├── AnalysisPanel.tsx    # Parent panel displaying classification, reply & logs
│   │   ├── ClassificationCard.tsx # Intent, priority, sentiment & department badges
│   │   ├── SuggestedReply.tsx   # Contextual reply draft with copy-to-clipboard
│   │   ├── AuditLog.tsx         # Step-by-step animated execution lifecycle
│   │   ├── RateLimitBanner.tsx  # Rate limit warning & contact CTA overlay/alert
│   │   └── BottomCTA.tsx        # Consultation conversion footer banner
│   ├── data/
│   │   └── sampleEmails.ts      # Pre-loaded 6 customer email scenarios
│   ├── types/
│   │   └── index.ts             # Global TypeScript interfaces & enums
│   └── utils/
│       ├── api.ts               # Client-side API fetch wrapper with error handling
│       └── auditLogBuilder.ts   # Helper for generating timestamped audit trails
├── functions/
│   └── api/
│       ├── classify.ts          # Serverless POST handler for LLM triage
│       └── _middleware.ts       # Cloudflare KV IP rate limiting middleware
├── wrangler.toml                # Cloudflare Pages & KV binding configuration
└── package.json
```

### 4.1 Frontend Component Responsibilities

- **`App.tsx`**: Manages global application state (active tab, selected email scenario, custom email input, analysis result, execution status `idle | loading | success | error`, rate limit status).
- **`EmailInbox.tsx`**: Renders the scenario selection list or toggles to `CustomEmailForm.tsx`. Controls validation state for the "Run AI Automation" action.
- **`AnalysisPanel.tsx`**: Receives `ClassificationResult` and execution state. Handles placeholder states and triggers sequential fade-in animations for `ClassificationCard`, `SuggestedReply`, and `AuditLog`.
- **`AuditLog.tsx`**: Implements a timed visual sequence (using `setTimeout` or CSS animations) to display timestamped milestones simulating routing execution.

### 4.2 Edge Function & Middleware Responsibilities

- **`functions/api/_middleware.ts`**:
  - Intercepts all requests targeting `/api/*`.
  - Extracts client IP strictly from `CF-Connecting-IP` header (ignoring `x-forwarded-for`).
  - Queries Cloudflare KV binding (`RATE_LIMIT_KV`) for key `rate:{ip}` storing a JSON array of millisecond timestamps.
  - Filters out timestamps older than 1 hour (3,600,000 ms).
  - If valid timestamp count >= `RATE_LIMIT_MAX` (configured via env variable, default: 20), halts request execution and returns HTTP 429 with dynamic `Retry-After` header.
  - Otherwise, pushes current timestamp `Date.now()` to the array, writes back to KV with `expirationTtl: 3600` (for inactive key cleanup), and passes execution to downstream handlers.
  - Implements fail-open error handling if KV reads/writes fail due to edge service degradation.
- **`functions/api/classify.ts`**:
  - Validates HTTP method (`POST`).
  - Validates payload structure and string length bounds (`emailContent` <= 2000 chars).
  - Formulates system prompt and structured JSON request to Anthropic Messages API (`https://api.anthropic.com/v1/messages`).
  - Parses upstream LLM JSON response with schema validation and fallback error handling.
  - Returns sanitized `ApiClassifyResponse` to client with standard CORS headers.

---

## 5. Data Flow & Execution Lifecycle

### 5.1 Scenario & Custom Email Execution Flow

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant App as React SPA (App.tsx)
    participant Edge as Cloudflare Edge (/api/classify)
    participant KV as Cloudflare KV Store
    participant Anthropic as Anthropic API

    User->>App: Selects Email or Enters Custom Text
    User->>App: Clicks "Run AI Automation"
    App->>App: Set state status = 'loading', start button spinner
    App->>Edge: POST /api/classify { emailContent, emailSubject, emailFrom }
    
    Edge->>KV: GET rate:{client_ip}
    KV-->>Edge: Returns JSON timestamp array (e.g. "[1700000000000, ...]")
    Edge->>Edge: Filter timestamps > 1 hour old (now - ts < 3600000)
    
    alt Rate Limit Exceeded (active count >= 20)
        Edge-->>App: HTTP 429 Too Many Requests { error, retryAfter }
        App->>App: Set state rateLimited = true
        App->>User: Render RateLimitBanner alert
    else Rate Limit OK (active count < 20)
        Edge->>KV: PUT rate:{client_ip} [timestamps + now] (TTL=3600s)
        Edge->>Anthropic: POST /v1/messages (System Prompt + Email)
        Anthropic-->>Edge: HTTP 200 OK { JSON output }
        Edge-->>App: HTTP 200 OK { classification, suggestedReply, reasoning }
        App->>App: Set status = 'success', store result
        App->>User: Render AnalysisPanel (Classification, Reply, Animated AuditLog)
    end
```

---

## 6. Security Architecture

1. **API Key Confidentiality**: The `LLM_API_KEY` environment variable is stored strictly in Cloudflare Pages secret environment bindings. It is never exposed in client JS bundles, source code repositories, or client responses.
2. **Strict Request Input Sanitization**:
   - `emailContent`: Truncated and validated to maximum 2,000 characters.
   - `emailSubject`: Truncated and validated to maximum 200 characters.
   - `emailFrom`: Truncated and validated to maximum 100 characters.
3. **Zero Storage Guarantee**:
   - Customer-submitted emails are processed strictly in edge function memory.
   - No raw email text or personal identifiers are written to disk, databases, Cloudflare KV, or log files.
4. **CORS & Security Headers**: Edge functions emit restrictive headers:
   - `Access-Control-Allow-Origin`: Configured to `https://automation.availlogic.com` (or current host in development).
   - `Content-Security-Policy`: Standard SPA CSP preventing inline script execution.
   - `X-Content-Type-Options: nosniff`.

---

## 7. Reliability, Resilience & Performance

- **Target End-to-End Latency**: Sub-2,000ms.
- **LLM Timeout Handling**: Edge API enforces a 10-second timeout on upstream Anthropic calls. If Anthropic times out, edge returns HTTP 504 Gateway Timeout.
- **JSON Parsing Resilience**: Upstream LLM responses are validated against a target TypeScript schema. If the LLM generates malformed JSON, a fallback regex extraction attempts repair before returning HTTP 502 Bad Gateway.
- **Client-Side UX Polish**:
  - Immediate visual feedback on click.
  - Animated Audit Log displays progressive step completion (0ms, 250ms, 500ms, 750ms) to create an engaging visual flow during results presentation.

---

## 8. Deployment & Build Pipeline

- **Host Infrastructure**: Cloudflare Pages (`automation.availlogic.com`).
- **Build Configuration**:
  - Build command: `npm run build`
  - Build output directory: `dist`
  - Node.js version: `20.x`
- **Wrangler Configuration (`wrangler.toml`)**:
  ```toml
  name = "demo-automation"
  pages_build_output_dir = "dist"
  compatibility_date = "2026-07-23"

  kv_namespaces = [
    { binding = "RATE_LIMIT_KV", id = "<CLOUDFLARE_KV_NAMESPACE_ID>" }
  ]
  ```
