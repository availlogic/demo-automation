# Project Constraints

## Technology Constraints

- **Frontend Stack**: Vite + React 18 + TypeScript.
- **Styling**: Vanilla CSS / Tailwind CSS (strict light mode UI palette).
- **Backend / Edge Functions**: Cloudflare Pages Functions (`/api/classify`).
- **AI Integration**: Serverless Anthropic API integration (e.g., `claude-sonnet-4-20250514` or configured model endpoint).
- **State Management**: React local state for interactive UI workflow.

---

## Platform & Hosting Constraints

- **Domain**: Hosted on Cloudflare Pages under subdomain `automation.availlogic.com`.
- **Runtime Environment**: Cloudflare Workers / Pages serverless edge environment.
- **Node.js Build Version**: Node.js 20.x environment (`npm run build`, output directory `dist`).

---

## Infrastructure Constraints

- **Serverless API Routing**: API calls handled by Cloudflare Pages Function endpoints (`functions/api/classify.ts`).
- **KV Storage**: Cloudflare KV binding required for per-IP rate limiting middleware.
- **Configuration Management**: Deployment parameters and KV bindings specified in `wrangler.toml` and Cloudflare Pages environment settings.

---

## Security Constraints

- **API Key Confidentiality**: All LLM API keys (`ANTHROPIC_API_KEY`) must reside securely in serverless environment variables and never be exposed to the client bundle.
- **Input Validation**: Strict request payload size limits (`emailContent` <= 2000 chars, `emailSubject` <= 200 chars, `emailFrom` <= 100 chars).
- **Rate Limiting**: Mandatory rate limiting per client IP (`CF-Connecting-IP`) backed by Cloudflare KV to prevent API quota exhaustion and abuse.

---

## Performance Constraints

- **Single-Page Application (SPA)**: Lightweight client architecture without multi-page router overhead.
- **Optimized LLM Latency**: System prompts crafted to output minimal, strictly structured JSON payloads for rapid response parsing.
- **Smooth Animations**: Lightweight UI transitions and typewriter effects without heavy animation framework overhead.

---

## Coding Constraints

- **TypeScript Strictness**: Strict TypeScript type checking across components, utilities, and edge functions.
- **Light Mode UI Only**: Fixed light color scheme using clean whites, soft grays, and professional blue accents. Dark mode toggle is intentionally omitted.
- **Structured Modular Architecture**: Codebase organized into clear component, data, type, and edge function modules (`src/components/`, `src/data/`, `src/types/`, `src/utils/`, `functions/api/`).

---

## Known Assumptions

- Visitors access the web application via modern desktop, tablet, or mobile browsers.
- Edge environment has outbound HTTPS connectivity to Anthropic API endpoints.

---

## Explicit Non-Goals

- Dark mode UI support.
- User account creation, authentication, or persistent user database storage.
- External email client integrations (Gmail, Outlook, Exchange).
- Configurable workflow builder interface for site visitors.
