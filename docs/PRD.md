# Product Requirements Document (PRD)
## AI Email Classification & Automation Routing Simulator (Workflow Simulator)

**Document Status**: Approved / Baseline (v1.0)  
**Target Subdomain**: `automation.availlogic.com`  
**Parent Brand**: AvailLogic (`availlogic.com`)  
**Service Line**: Business Automation Practice  
**Associated Documents**: [Vision.md](file:///Users/victorxu/projects/demo-automation/docs/Vision.md), [Constraints.md](file:///Users/victorxu/projects/demo-automation/docs/Constraints.md), [Research_Report.md](file:///Users/victorxu/projects/demo-automation/docs/Research_Report.md), [Idea.md](file:///Users/victorxu/projects/demo-automation/docs/Idea.md)

---

## 1. Executive Summary

The **Workflow Simulator** (`automation.availlogic.com`) is an interactive, real-time AI email classification and routing demonstration platform engineered for AvailLogic's Business Automation practice. Built as a high-impact, zero-friction B2B lead generation tool, the web application allows prospective enterprise clients—specifically Operations Managers, Administrative Leads, and SME Business Owners—to directly experience how large language models (LLMs) evaluate, classify, route, and draft responses for incoming customer emails in real time.

Rather than relying on static slide decks, sales videos, or gated 14-day trials, the Workflow Simulator provides an un-gated, live workbench. Visitors can interact with a pre-loaded library of six realistic customer email scenarios or input their own custom email text (including multi-lingual inquiries). The system performs real-time intent extraction, priority scoring, sentiment analysis, department routing, context-aware draft generation, and step-by-step timestamped audit logging via a serverless Anthropic Claude integration hosted on Cloudflare Pages Functions.

---

## 2. Background

Small and Medium Enterprises (SMEs) handling high-volume customer communications face mounting pressure to reduce response times and operational overhead. In 2026, while AI customer service technology is rapidly accelerating, 62% of SME automation initiatives encounter friction during the vendor evaluation phase. Enterprise buyers are fatigued by abstract sales claims, complex integration prerequisites, and gated trial forms.

AvailLogic’s Business Automation division identified a strategic whitespace: providing instant, ungated, interactive proof-of-value. The Workflow Simulator bridges the trust gap by demonstrating working AI automation in under 2 seconds, serving as the primary top-of-funnel lead acquisition engine for AvailLogic's custom automation consulting services.

---

## 3. Problem Statement

SME operations and support departments face four core operational bottlenecks:

1. **Manual Triage Bottleneck**: Staff spend 18%–25% of their daily bandwidth manually reading, sorting, and forwarding incoming customer emails.
2. **High-Priority Email Slippage**: Urgent customer inquiries (e.g., refund demands, escalated complaints, high-value commercial leads) get buried in standard inboxes, extending first-response times from an acceptable 15–30 minutes to 4.2–6.8 hours.
3. **Department Misrouting ("Ping-Pong")**: Manual forwarding yields a 14% misrouting rate, bickering between internal departments (Sales vs Support vs Billing) before reaching the correct owner.
4. **Repetitive Draft Fatigue**: Up to 60% of incoming inquiries involve routine questions. Employees waste skilled hours re-typing boilerplate answers, leading to consistent typos, tone mismatch, and burnout.

---

## 4. Product Vision Alignment

The Workflow Simulator directly operationalizes the goals established in [Vision.md](file:///Users/victorxu/projects/demo-automation/docs/Vision.md) and [Research_Report.md](file:///Users/victorxu/projects/demo-automation/docs/Research_Report.md):
- **Interactive Proof of Value**: Demonstrating tangible AI intelligence using real LLM execution rather than static mockups.
- **Process Transparency**: Demystifying "black box" AI outputs via an animated, step-by-step timestamped audit log.
- **Brand & Lead Conversion**: Seamlessly embedding AvailLogic navigation links (`availlogic.com`) and consultation call-to-action (CTA) banners to turn demo engagement into qualified client leads.

---

## 5. Goals

- **Immediate Value Demonstration**: Deliver real-time classification, reply drafting, and audit logging with sub-2-second end-to-end response latency.
- **Dual Evaluation Modes**: Support both a pre-loaded 6-scenario library and an un-gated custom email input workbench.
- **High-Fidelity Classification**: Extract 6 distinct metadata parameters per email: intent, intent confidence score, priority level, sentiment state, target department, and keyword tags.
- **Empathetic Draft Generation**: Generate context-aware, professionally written email response drafts ready for one-click copy.
- **Lead Capture Conversion**: Drive qualified visitors to book bespoke automation consultations via prominent CTAs.

---

## 6. Non-goals

- **Live Mailbox Sync / Protocols**: No direct IMAP, POP3, SMTP, Gmail API, or Microsoft Outlook API integrations.
- **User Authentication / Accounts**: No registration, login, session persistence, or client database storage.
- **Dark Mode Theme**: Fixed light-mode UI palette only.
- **Custom Workflow Builder**: No drag-and-drop node graph editor or end-user workflow rule configuration in v1.0.
- **Automated Email Dispatch**: The app generates response drafts for review/copying but does not send actual emails.

---

## 7. Target Users

1. **Operations Managers**: Focused on enforcing SLAs, eliminating triage bottlenecks, and streamlining cross-department routing.
2. **Administrative Leads**: Focused on eliminating email backlogs, reducing response turnaround, and improving reply consistency.
3. **SME Business Owners (10–200 employees)**: Focused on scaling business capacity and revenue without linearly scaling administrative headcount.

---

## 8. Personas

### Persona A: Sarah Chen - Operations Manager
- **Context**: Manages a team of 12 support and ops staff at a growing e-commerce company.
- **Pain Point**: Spends 2 hours every morning reviewing unassigned tickets and resolving department forwarding errors.
- **Goal**: Wants an automated system that correctly categorizes and routes emails so her team can focus on high-priority tickets.

### Persona B: Mark Davis - Administrative Lead
- **Context**: Leads office administration at a B2B professional services firm.
- **Pain Point**: Tired of drafting repetitive answers to standard inquiries and fears urgent client emails getting lost.
- **Goal**: Needs instant AI-drafted replies that staff can review and send in seconds.

### Persona C: Elena Rostova - SME Business Founder / CEO
- **Context**: Owner of a 45-person logistics services company.
- **Pain Point**: Skeptical of generic AI hype and expensive software platforms requiring weeks of setup.
- **Goal**: Wants fast, practical proof of how AI automation saves operational money before committing consulting budget.

---

## 9. User Journeys

### Journey 1: Exploring Pre-Loaded Scenarios
1. Visitor arrives at `automation.availlogic.com` and views the Topbar, Intro Banner, Email Inbox, and empty Analysis Panel.
2. Visitor selects **Email 1 ("Refund Request - Broken product ASAP")** from the inbox list.
3. The selected email highlights and expands to show sender, subject, and full body text.
4. Visitor clicks **"Run AI Automation"**.
5. The button transitions to a loading state ("Analysing...") with a gentle spinner pulse.
6. Edge API processes the request via Anthropic Claude API.
7. Within 1.5 seconds, the Analysis Panel animates into view:
   - **Classification Card** displays Intent (*Refund Request*), Confidence (*94%*), Priority (*High* badge), Sentiment (*Frustrated*), Department (*Customer Support*), and Tags (*refund*, *defective*, *urgent*).
   - **Suggested Reply** populates with an empathetic draft and a "Copy to Clipboard" action.
   - **Audit Log** animates step-by-step timestamps simulating real-time routing.
8. Visitor clicks **"Copy to Clipboard"** to inspect the draft quality.
9. Visitor clicks the bottom banner CTA **"Book a Free Consultation"** to schedule a meeting on `availlogic.com`.

### Journey 2: Testing Custom Customer Email
1. Visitor selects the **"Write Custom Email"** tab/toggle in the Inbox panel.
2. Visitor pastes a real customer email thread in German or English into the text field.
3. Live character counter updates (e.g. `450 / 2000`).
4. Visitor clicks **"Run AI Automation"**.
5. Edge API evaluates the custom text and returns structured classification metadata and an empathetic draft response.
6. Analysis Panel renders the tailored results, proving AI capability on arbitrary text.

---

## 10. User Stories

| ID | As a... | I want to... | So that... |
| :--- | :--- | :--- | :--- |
| **US-01** | Prospective Client | view a list of realistic pre-loaded email scenarios | I can instantly test the AI without typing sample text. |
| **US-02** | Operations Manager | see intent, priority, sentiment, and department classification | I can judge the accuracy and depth of AI triage. |
| **US-03** | Administrative Lead | view an AI-generated draft response tailored to the email | I can evaluate how much drafting time AI saves my staff. |
| **US-04** | Site Visitor | copy the suggested reply draft with one click | I can inspect or reuse the draft text easily. |
| **US-05** | SME Owner | paste custom email text from my own business | I can verify that the AI works on my company's specific customer inquiries. |
| **US-06** | Site Visitor | see an animated audit log of the processing steps | I understand the end-to-end routing lifecycle and timing. |
| **US-07** | High-Volume User | receive clear feedback if I exceed demo rate limits | I understand why requests are paused and know how to contact sales for full access. |
| **US-08** | Site Visitor | click direct navigation links to `availlogic.com` | I can easily book an automation consultation when convinced. |

---

## 11. Functional Requirements

### 11.1 Layout & Navigation (Topbar & CTA)
- **FR-01 (Topbar)**: Fixed top header (~56px height) containing:
  - Left: AvailLogic Logo linking to `https://availlogic.com`.
  - Center: Product title `"Workflow Simulator"`.
  - Right: External navigation link `"availlogic.com →"` opening in a new tab.
- **FR-02 (Intro Banner)**: Header banner displaying title `"AI Email Classification & Automation Routing Simulator"` and explanatory subtitle.
- **FR-03 (Bottom CTA Banner)**: Conversion section featuring two primary buttons:
  - `"Book a Free Consultation →"` (linking to Calendly / AvailLogic contact page).
  - `"Learn More →"` (linking to `availlogic.com/services/business-automation`).

### 11.2 Email Inbox Component
- **FR-04 (Pre-loaded Library)**: Display 6 pre-loaded sample emails covering distinct business intents:
  1. *Refund Request* (High Priority)
  2. *Product Inquiry* (Low Priority)
  3. *Complaint* (Urgent Priority)
  4. *Partnership Inquiry* (Medium Priority)
  5. *Order Status* (Low Priority)
  6. *Technical Support* (Medium Priority)
- **FR-05 (Selection State)**: Clicking an email highlights the card with a blue border and displays full email metadata (From, Subject, Body).
- **FR-06 (Custom Workbench Mode)**: Toggle switch between "Sample Emails" and "Write Custom Email".
- **FR-07 (Custom Input Validation)**: Textarea with placeholder text, real-time character counter (`max 2000 chars`), subject input (`max 200 chars`), and sender input (`max 100 chars`).
- **FR-08 (Execution Action)**: "Run AI Automation" button with loading state ("Analysing...") and disabled state when input is empty or processing.

### 11.3 Analysis Panel Component
- **FR-09 (Classification Card)**: Render 6 classification fields:
  - *Intent*: One of `["Product Inquiry", "Refund Request", "Complaint", "Order Status", "Technical Support", "Partnership Inquiry", "General Feedback", "Appointment Request"]`.
  - *Confidence Score*: Formatted percentage badge (e.g. `94%`).
  - *Priority*: Color-coded badge (`low`: gray/blue, `medium`: amber, `high`: orange, `urgent`: red).
  - *Sentiment*: State indicator (`positive`, `neutral`, `frustrated`, `angry`).
  - *Department*: Target team (`Sales`, `Customer Support`, `Technical Team`, `Management`, `Partnerships`).
  - *Tags*: Array of 2–4 keyword tags.
- **FR-10 (Suggested Reply Card)**: Display AI-drafted reply text with a dedicated "Copy to Clipboard" button that shows a checkmark visual confirmation ("Copied!") for 2 seconds upon click.
- **FR-11 (Reasoning Display)**: 1–2 sentence explanatory rationale outlining why the AI classified and routed the email as shown.
- **FR-12 (Animated Audit Log)**: Sequential, timestamped execution trail:
  - `00:00 - Email received & payload validated`
  - `00:12 - Intent & sentiment classified by AI`
  - `00:15 - Department routing assigned`
  - `00:18 - Suggested reply draft generated`

### 11.4 Backend Edge API (`/api/classify`)
- **FR-13 (Endpoint Specification)**: HTTP POST endpoint at `functions/api/classify.ts`.
- **FR-14 (Payload Validation)**:
  - Validate `emailContent` (required, string, 1–2000 chars).
  - Validate `emailSubject` (optional, string, max 200 chars).
  - Validate `emailFrom` (optional, string, max 100 chars).
  - Return HTTP 400 Bad Request on invalid payloads.
- **FR-15 (LLM Provider Integration)**: Invoke LLM provider API endpoint (configurable via `LLM_BASE_URL` and `LLM_MODEL_NAME`, defaulting to Anthropic API `claude-3-5-sonnet-20241022`) with a strict system prompt enforcing valid JSON output.
- **FR-16 (Rate Limiting Middleware)**: Enforce IP-based rate limiting via Cloudflare KV (`rate:{ip}` key):
  - Limit: Configurable (default 20 requests per hour per IP).
  - On limit breach: Return HTTP 429 Too Many Requests with friendly error response.

---

## 12. Non-functional Requirements

- **NFR-01 (Performance)**: End-to-end API response time under 2,000ms. Client-side bundle size under 150KB gzipped. Initial Page Load under 1.0s.
- **NFR-02 (Security)**: `LLM_API_KEY` stored exclusively in serverless environment variables. Zero exposure in client-side JS bundles. Zero persistence of submitted email text in database logs.
- **NFR-03 (Usability & Design Aesthetics)**: Fixed light-mode UI scheme adhering to Slate-50 background (`#F8FAFC`), White cards (`#FFFFFF`), Blue-600 primary accents (`#2563EB`), and Inter/system font stack. Responsive desktop (2-column) and mobile (single-column) layouts.
- **NFR-04 (Reliability)**: API error handling with graceful client-side toast/banner notifications ("Something went wrong. Please try again.").
- **NFR-05 (Accessibility)**: Semantic HTML tags (`<header>`, `<main>`, `<article>`, `<button>`), accessible contrast ratios (>4.5:1), and keyboard navigation support.

---

## 13. Business Rules

- **BR-01 (Rate Limit Threshold)**: Max 20 classification requests per 3600 seconds per IP address.
- **BR-02 (Payload Size Cap)**: Maximum 2,000 characters per email body submission to prevent API token exploitation.
- **BR-03 (Zero Storage Guarantee)**: Email text processed strictly in edge memory; no raw text saved to disk, KV, or log files.
- **BR-04 (Synthetic Sample Data)**: All pre-loaded sample emails must use synthetic domain names (`@example.com`, `@techpartners.io`).

---

## 14. Assumptions

- Visitors access the web application via modern web browsers (Chrome, Safari, Firefox, Edge).
- Cloudflare Pages Functions edge environment maintains outbound HTTPS connectivity to Anthropic API endpoints.
- Per-demo LLM running costs (~$0.005–$0.015/request) are absorbed as marketing lead generation expenditure.

---

## 15. Constraints

- **Frontend**: Vite + React 18 + TypeScript.
- **Styling**: Vanilla CSS / Tailwind CSS (strict light mode UI palette).
- **Backend Edge**: Cloudflare Pages Functions (`functions/api/classify.ts`) + Cloudflare KV binding.
- **LLM Endpoint**: Configurable via `LLM_BASE_URL` & `LLM_MODEL_NAME` (default: Anthropic API `claude-3-5-sonnet-20241022`).
- **Hosting Domain**: `automation.availlogic.com`.
- **Node.js Target**: Node.js 20.x environment (`npm run build`, output `dist`).

---

## 16. Dependencies

- **Cloudflare Pages & KV**: Serverless edge function runtime and distributed key-value store.
- **Anthropic API**: External LLM inference provider for structured JSON classification.
- **React & Vite Toolchain**: Modern frontend build and component system.

---

## 17. Risks & Mitigations

| Risk | Impact | Mitigation Strategy |
| :--- | :--- | :--- |
| **API Key Leakage** | Critical | Secure API keys in Cloudflare environment variables; never compile into frontend bundle. |
| **LLM Output Malformed JSON** | High | Enforce system prompt JSON formatting; wrap edge response in `try/catch` JSON parser with fallback schema. |
| **API Quota Abuse / Cost Inflation** | High | Implement strict IP-based Cloudflare KV rate limiting and 2000-char input validation. |
| **Upstream API Latency Spikes** | Medium | Show animated UI loading states and typewriter effects to maintain user engagement during wait times. |
| **Low Lead Conversion** | Medium | Place prominent, high-converting consultation booking CTAs on the topbar and bottom page footer. |

---

## 18. Acceptance Criteria

- [ ] **AC-01**: Topbar displays AvailLogic logo, "Workflow Simulator" title, and working link to `availlogic.com`.
- [ ] **AC-02**: Inbox renders 6 pre-loaded sample emails displaying sender, subject, and preview text.
- [ ] **AC-03**: Selecting a sample email populates the view card with full email text.
- [ ] **AC-04**: Clicking "Write Custom Email" toggles to a textarea with live character counter capped at 2,000 chars.
- [ ] **AC-05**: Clicking "Run AI Automation" triggers loading animation and POST request to `/api/classify`.
- [ ] **AC-06**: Successful API response renders Intent, Confidence %, Priority badge, Sentiment, Department, and Keyword Tags.
- [ ] **AC-07**: Suggested Reply card displays context-aware draft text with a functioning "Copy to Clipboard" button.
- [ ] **AC-08**: Audit Log renders step-by-step animated timestamps of the automation lifecycle.
- [ ] **AC-09**: Submitting more than 20 requests within an hour from the same IP returns a 429 Rate Limit banner notification.
- [ ] **AC-10**: Application layout is fully responsive on desktop (>=1024px) and mobile (<768px) viewports.

---

## 19. Success Metrics

- **Visitor Engagement Rate**: >65% of unique visitors execute at least one AI classification run (pre-loaded or custom).
- **Custom Input Usage**: >25% of engaging visitors test custom email submissions.
- **Consultation Click-Through Rate (CTR)**: >5% of visitors click from the simulator to the AvailLogic consultation booking page.
- **Demo Reliability**: >99.5% successful classification uptime with average latency under 1.8 seconds.

---

## 20. Scope (MVP v1.0)

- Single Page Application (SPA) architecture in React 18 + Vite + TypeScript.
- Topbar, Intro Banner, Pre-loaded Inbox (6 scenarios), Custom Email Workbench, Analysis Panel (Classification, Suggested Reply, Audit Log), and Bottom CTA Banner.
- Edge function `/api/classify` with Anthropic API integration.
- Cloudflare KV IP-based rate limiting middleware.

---

## 21. Future Scope (v2.0+)

- Multilingual voice playback for suggested reply drafts.
- Interactive CRM integration previews (e.g. "Simulate Salesforce Ticket Creation").
- Industry-specific scenario filter dropdowns (E-commerce, Healthcare, Logistics, Real Estate).
- Shareable demo result links (query-param encoded state).

---

## 22. Open Questions

1. **Conversion Tracking Baseline**: Post-launch click-through rate targets will be measured and established using web analytics data post-launch.
2. **Rate Limit Threshold**: *[Resolved]* 20 requests/hour/IP is confirmed as the approved baseline starting point for prospective buyer testing while protecting API quotas.

---

## 23. Change Log

| Timestamp | Type | Summary | Sections |
| :--- | :--- | :--- | :--- |
| 2026-07-23T16:53:15Z | Add | Initial creation of Product Requirements Document (PRD v1.0) from Vision, Constraints, Research Report, and Idea docs | All Sections (1–23) |
| 2026-07-23T16:55:44Z | Replace | Resolved rate limit baseline (20 reqs/hr/IP confirmed) and clarified conversion rate post-launch analytics tracking based on user feedback | Open Questions, Change Log |
