# AI Email Classification & Automation Routing Simulator (Workflow Simulator)

**Target Domain**: `automation.availlogic.com`  
**Parent Brand**: AvailLogic (`availlogic.com`)  
**Service Line**: Business Automation Practice  
**Status**: Production Ready (v1.0)

---

## Project Background

The **Workflow Simulator** (`automation.availlogic.com`) is an ungated, real-time interactive web application designed for AvailLogic's Business Automation practice. Built as a high-impact B2B lead generation tool, it allows prospective enterprise clients—specifically Operations Managers, Administrative Leads, and SME Business Owners—to evaluate how large language models (LLMs) evaluate, classify, route, and draft responses for incoming customer emails in real time with sub-2-second end-to-end latency.

Rather than relying on static slide decks or gated 14-day forms, visitors can interact with a pre-loaded library of six realistic customer email scenarios or submit custom email text (including multi-lingual inquiries).

---

## Architecture Overview

The system is built on a serverless single-page application architecture:

```
                          ┌────────────────────────┐
                          │   Client Web Browser   │
                          └───────────┬────────────┘
                                      │
                                      │  HTTPS POST /api/classify
                                      ▼
┌──────────────────────────────────────────────────────────────────────────┐
│                 Cloudflare Pages Serverless Edge Environment            │
│                                                                          │
│  ┌───────────────────────┐             ┌──────────────────────────────┐  │
│  │    _middleware.ts     │ ◄─────────► │ Cloudflare KV RATE_LIMIT_KV │  │
│  │ (IP Rate Limiting 429)│             └──────────────────────────────┘  │
│  └───────────┬───────────┘                                               │
│              │                                                           │
│              ▼                                                           │
│  ┌───────────────────────┐             ┌──────────────────────────────┐  │
│  │     classify.ts       │ ──────────► │    Anthropic Claude API      │  │
│  │ (LLM Request Handler) │ ◄────────── │   (claude-sonnet model)      │  │
│  └───────────────────────┘             └──────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────────────┘
```

- **Frontend SPA**: React 18 + Vite 5 + TypeScript 5 styled with Tailwind CSS (light-mode palette: Slate-50 background `#F8FAFC`, White cards `#FFFFFF`, Blue-600 accents `#2563EB`).
- **Serverless Edge Handlers**: Cloudflare Pages Functions (`functions/api/classify.ts`, `functions/api/_middleware.ts`).
- **Abuse Prevention**: Cloudflare KV IP-based rate limiting (max 20 requests per hour per IP).
- **Zero Storage Guarantee**: Email text processed strictly in edge memory without persistence.

---

## Design Principles

1. **Documentation as Single Source of Truth (SSOT)**: Implementation strictly follows specifications defined in `docs/`.
2. **Test-Driven Development (TDD)**: Comprehensive unit, component, and API test coverage via Vitest and React Testing Library.
3. **Zero Friction Proof of Value**: Live LLM execution without mandatory signup forms.
4. **Lead Conversion Integration**: Seamlessly integrated topbar and footer banners linking to `availlogic.com` for consultation bookings.

---

## Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend Framework** | React 18.3 |
| **Build System** | Vite 5.1 |
| **Language** | TypeScript 5.3 (Strict) |
| **Styling** | Tailwind CSS 3.4 |
| **Testing** | Vitest 1.3 + React Testing Library + JSDOM |
| **Serverless Runtime** | Cloudflare Pages Functions (Node 20.x compatibility) |
| **Rate Limit Store** | Cloudflare KV (`RATE_LIMIT_KV`) |
| **AI LLM Inference** | Anthropic API (`claude-3-5-sonnet-20241022`) |

---

## Setup & Dependency Instructions

### Prerequisites
- Node.js 20.x or higher
- npm 10.x or higher

### Installation
```bash
# Clone the repository
git clone https://github.com/availlogic/demo-automation.git
cd demo-automation

# Install npm dependencies
npm install
```

---

## Running Locally

```bash
# Start local Vite development server
npm run dev

# Run local Cloudflare Pages preview with Functions and KV mocking
npx wrangler pages dev . --kv=RATE_LIMIT_KV
```

---

## Testing Instructions

```bash
# Run unit, component, and API integration test suite
npm test

# Run TypeScript strict type-check
npm run type-check
```

---

## Build & Deployment Instructions

```bash
# Build production bundle to dist/
npm run build
```

To deploy to Cloudflare Pages:
1. Connect this repository to a Cloudflare Pages project.
2. Set build command: `npm run build` and output directory: `dist`.
3. Cloudflare Pages Functions routing is configured via `public/_routes.json` (only `/api/*` routed to Functions, `/assets/*` served statically).
4. Configure environment variables in Cloudflare Pages dashboard (**Settings** -> **Environment variables**):
   - `LLM_API_KEY` (Required): Secret API key for the LLM provider.
   - `LLM_BASE_URL` (Optional): Endpoint URL (default: `https://api.anthropic.com/v1/messages`).
   - `LLM_MODEL_NAME` (Optional): Model identifier (default: `claude-3-5-sonnet-20241022`).
   - `RATE_LIMIT_MAX` (Optional): Maximum allowed classification requests per hour per IP (default: `20`).
5. Bind KV namespace `RATE_LIMIT_KV`.

---

## Usage Examples

### Scenario Selection
1. Open the application.
2. Select any of the 6 pre-loaded scenarios (e.g. *Refund Request - Broken product ASAP*).
3. Click **"Run AI Automation"**.
4. View the real-time classification metadata badges, empathetic suggested reply draft, and timestamped audit log.

### Custom Email Input
1. Click the **"Write Custom Email"** tab.
2. Paste customer email text (up to 2,000 characters).
3. Click **"Run AI Automation"** to extract custom intent, sentiment, department, and draft response.

---

## Iframe Embedding & Auto-Height Communication

When embedded in an `<iframe>` on the main site (`availlogic.com`), the application uses the `useIframeAutoHeight` hook (`src/hooks/useIframeAutoHeight.ts`) to dynamically calculate page body height and notify the parent window via `postMessage`.

### Message Specification
- **Event Type**: `AVAILLOGIC_DEMO_RESIZE`
- **Payload Format**: `{ type: 'AVAILLOGIC_DEMO_RESIZE', height: number }`
- **Target Origin**: `'*'`
- **Triggers**: Initial mount, `window` load/resize, and DOM tree mutations via `ResizeObserver`.

