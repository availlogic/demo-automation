# Demo 1: Workflow Simulator

> **Project**: AI Email Classification & Automation Routing Simulator
> **Subdomain**: `automation.availlogic.com`
> **Service**: Business Automation
> **Target Industry**: SME Operations / Administrative Management

---

## 1. Overview

This demo simulates an AI-powered email processing workbench. Visitors experience how an AI system can automatically read incoming customer emails, classify them by intent and priority, route them to the correct department, and draft suggested replies - all in real time.

The core value proposition: instead of showing a pretty workflow diagram, visitors interact with **real AI** that actually understands email content and makes intelligent routing decisions.

---

## 2. Target Audience & Pain Point

**Audience**: Operations managers, administrative leads, and business owners at SMEs (10-200 employees).

**Pain Point**: Every day, staff manually read dozens to hundreds of customer emails, mentally classify them (support request? sales inquiry? complaint? partnership proposal?), and forward them to the right person. This is tedious, error-prone, and slow. Urgent emails get buried. Routine requests consume skilled employees' time.

---

## 3. UI/UX Design

### 3.1 Overall Layout

Light mode only. Color palette inspired by productivity/email tools - clean whites, soft grays, with blue as the primary accent color (professional, trustworthy).

```
┌──────────────────────────────────────────────────────────────────┐
│  [AvailLogic Logo -> availlogic.com]   Workflow Simulator  [?]  │  <- Topbar
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌─ Intro Banner ──────────────────────────────────────────────┐ │
│  │  AI Email Classification & Routing Demo                     │ │
│  │  See how AI automates email triage in seconds.              │ │
│  └─────────────────────────────────────────────────────────────┘ │
│                                                                  │
│  ┌─ Email Inbox ─────────────┐  ┌─ Analysis Panel ────────────┐ │
│  │                           │  │                              │ │
│  │  [Email 1] selected       │  │  Classification Result       │ │
│  │  [Email 2]                │  │  ┌────────────────────────┐  │ │
│  │  [Email 3]                │  │  │ Intent: Refund Request │  │ │
│  │  [Email 4]                │  │  │ Priority: High         │  │ │
│  │  [Email 5]                │  │  │ Sentiment: Frustrated  │  │ │
│  │  [Email 6]                │  │  │ Department: Support    │  │ │
│  │                           │  │  └────────────────────────┘  │ │
│  │  ── or ──                 │  │                              │ │
│  │  [Write Custom Email]     │  │  Suggested Reply             │ │
│  │  ┌─────────────────────┐  │  │  ┌────────────────────────┐  │ │
│  │  │ Type your email...  │  │  │  │ Dear Customer, ...     │  │ │
│  │  │                     │  │  │  │                        │  │ │
│  │  └─────────────────────┘  │  │  └────────────────────────┘  │ │
│  │  [▶ Run AI Automation]    │  │                              │ │
│  └───────────────────────────┘  │  Audit Log                   │ │
│                                  │  ┌────────────────────────┐  │ │
│                                  │  │ 00:00 Email received   │  │ │
│                                  │  │ 00:12 AI classified    │  │ │
│                                  │  │ 00:15 Routed to Support│  │ │
│                                  │  │ 00:18 Draft generated  │  │ │
│                                  │  └────────────────────────┘  │ │
│                                  └──────────────────────────────┘ │
│                                                                  │
│  ┌─ Bottom CTA ────────────────────────────────────────────────┐ │
│  │  Want this for your business? -> availlogic.com/contact     │ │
│  └─────────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────┘
```

### 3.2 Responsive Behavior

- **Desktop (>= 1024px)**: Two-column layout as shown above.
- **Tablet (768px - 1023px)**: Two columns, narrower.
- **Mobile (< 768px)**: Single column. Inbox stacks above Analysis Panel. Selected email content collapses into an expandable section.

### 3.3 Design Details

- **Color Palette**: White (#FFFFFF) background, Slate-50 (#F8FAFC) panels, Blue-600 (#2563EB) primary accent, Amber-500 (#F59E0B) for warnings/high priority, Emerald-500 (#10B981) for success states, Red-500 (#EF4444) for urgent/negative sentiment.
- **Typography**: Inter or system font stack. 14px body, 16px headings within panels.
- **Email list items**: Card-style with subtle left border color indicating status (gray = unprocessed, blue = processing, green = done).
- **Animations**: Fade-in for analysis results. Typewriter effect for audit log entries. Gentle pulse on the "processing" state.

---

## 4. Interaction Flow

### 4.1 Initial State

- Inbox shows 6 pre-loaded emails (see Section 7 for content).
- Analysis Panel shows a placeholder message: "Select an email and click 'Run AI Automation' to begin."
- No email is selected by default.

### 4.2 Pre-loaded Email Flow

1. Visitor clicks an email in the inbox list.
2. Email content expands/highlights in the inbox panel, showing From, Subject, and Body.
3. Visitor clicks **"Run AI Automation"** button.
4. Button changes to loading state ("Analysing...") with spinner.
5. API call to Cloudflare Function.
6. On response, Analysis Panel populates with animated transitions:
   - **Classification Card**: Intent tag, Priority badge (color-coded), Sentiment indicator, Assigned Department.
   - **Suggested Reply**: AI-generated professional reply text with "Copy to Clipboard" button.
   - **Audit Log**: Timestamped step-by-step log of the automation process.

### 4.3 Custom Email Flow

1. Visitor clicks "Write Custom Email" toggle below the email list.
2. A text area appears with placeholder: "Paste or type an email from a customer..."
3. Visitor enters text and clicks **"Run AI Automation"**.
4. Same API call and response flow as above.

### 4.4 Error States

- **Rate limit exceeded**: Show a friendly banner: "You've reached the demo limit. Try again in [X] minutes, or contact us for a full demonstration."
- **API error**: "Something went wrong. Please try again."
- **Empty input**: Button stays disabled until content is present.

---

## 5. Technical Architecture

### 5.1 Project Structure

```
automation-demo/
├── src/
│   ├── App.tsx                  # Main app component
│   ├── main.tsx                 # Entry point
│   ├── index.css                # Global styles (Tailwind)
│   ├── components/
│   │   ├── Topbar.tsx           # Navigation bar with AvailLogic link
│   │   ├── IntroBanner.tsx      # Hero/intro section
│   │   ├── EmailInbox.tsx       # Email list + custom input
│   │   ├── EmailItem.tsx        # Individual email card
│   │   ├── AnalysisPanel.tsx    # Classification + reply + log
│   │   ├── ClassificationCard.tsx
│   │   ├── SuggestedReply.tsx
│   │   ├── AuditLog.tsx
│   │   ├── BottomCTA.tsx        # Call-to-action banner
│   │   └── RateLimitBanner.tsx
│   ├── data/
│   │   └── sampleEmails.ts      # Pre-loaded email content
│   ├── types/
│   │   └── index.ts             # TypeScript interfaces
│   └── utils/
│       └── api.ts               # API call helper
├── functions/
│   └── api/
│       ├── classify.ts          # LLM classification endpoint
│       └── _middleware.ts       # Rate limiting middleware
├── public/
│   └── favicon.ico
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
└── wrangler.toml                # Cloudflare config (KV binding)
```

### 5.2 Frontend Stack

- **Framework**: Vite + React 18 + TypeScript
- **Styling**: Tailwind CSS (light mode only)
- **Animations**: CSS transitions + framer-motion (optional, keep lightweight)
- **No router needed**: Single page application, no navigation

### 5.3 Cloudflare Pages Function: `/api/classify`

**Endpoint**: `POST /api/classify`

**Request Body**:
```json
{
  "emailContent": "string (max 2000 characters)",
  "emailSubject": "string (optional, max 200 characters)",
  "emailFrom": "string (optional, max 100 characters)"
}
```

**Response Body**:
```json
{
  "classification": {
    "intent": "Refund Request",
    "intentConfidence": 0.94,
    "priority": "high",
    "sentiment": "frustrated",
    "department": "Customer Support",
    "tags": ["refund", "product-defective", "urgent"]
  },
  "suggestedReply": "Dear [Customer],\n\nThank you for reaching out...",
  "reasoning": "The email mentions a broken product received 3 days ago and requests a full refund. The tone indicates frustration. Routing to Customer Support with high priority."
}
```

**LLM System Prompt**:
```
You are an AI email triage system for a mid-sized e-commerce company called "NovaMart".

Analyse the incoming customer email and return a JSON response with:

1. "classification" object:
   - "intent": One of ["Product Inquiry", "Refund Request", "Complaint", "Order Status", "Technical Support", "Partnership Inquiry", "General Feedback", "Appointment Request"]
   - "intentConfidence": Float 0-1
   - "priority": One of ["low", "medium", "high", "urgent"]
   - "sentiment": One of ["positive", "neutral", "frustrated", "angry"]
   - "department": One of ["Sales", "Customer Support", "Technical Team", "Management", "Partnerships"]
   - "tags": Array of 2-4 relevant keyword tags

2. "suggestedReply": A professional, empathetic reply draft (100-200 words). Address the customer's specific concern. Use placeholder [Customer] for the name.

3. "reasoning": A brief explanation (1-2 sentences) of why you classified and routed this way.

Return ONLY valid JSON.
```

### 5.4 Rate Limiting Middleware

Uses Cloudflare KV to track per-IP request counts.

**Logic**:
1. Extract client IP from `CF-Connecting-IP` header.
2. Read counter from KV: `rate:{ip}`.
3. If counter >= configured limit, return 429 with retry-after header.
4. Increment counter with TTL = configured window (e.g. 3600 seconds).

---

## 6. Environment Variables (Cloudflare)

| Variable | Description | Example |
|----------|-------------|---------|
| `LLM_API_KEY` | LLM API key (Required) | `sk-ant-...` |
| `LLM_BASE_URL` | LLM API endpoint base URL (Optional) | `https://api.anthropic.com/v1/messages` |
| `LLM_MODEL_NAME` | LLM model identifier (Optional) | `claude-3-5-sonnet-20241022` |
| `RATE_LIMIT_MAX_REQUESTS` | Max requests per window per IP | `20` |
| `RATE_LIMIT_WINDOW_SECONDS` | Rate limit window in seconds | `3600` |
| `KV_NAMESPACE` | KV namespace binding name | (bound in wrangler.toml) |

All variables must be configurable via Cloudflare dashboard or wrangler.toml. No hardcoded values in code.

---

## 7. Pre-loaded Email Content

Six sample emails covering different intents:

### Email 1: Refund Request (High Priority)
```
From: sarah.chen@example.com
Subject: Broken product - need refund ASAP

Hi,

I ordered a wireless keyboard (Order #NM-20267812) last week and it arrived with several keys not working. I've tried troubleshooting but nothing helps. This is really frustrating as I need it for work.

I'd like a full refund processed immediately. Please confirm within 24 hours.

Thanks,
Sarah
```

### Email 2: Product Inquiry (Low Priority)
```
From: james.wilson@example.com
Subject: Question about the UltraScreen 27" monitor

Hello,

I'm considering purchasing your UltraScreen 27" monitor for my home office. Could you tell me:
1. Does it support USB-C with power delivery?
2. What's the response time for gaming?
3. Is there a student discount available?

Best regards,
James
```

### Email 3: Complaint (Urgent)
```
From: maria.lopez@example.com
Subject: THIRD time contacting you about wrong delivery

This is my THIRD email about this issue. I ordered a laptop stand (Order #NM-20268901) but received a phone case instead. TWICE. I've been waiting for two weeks and no one has resolved this.

If this isn't fixed today, I'm disputing the charge with my bank and leaving reviews everywhere.

Maria
```

### Email 4: Partnership Inquiry (Medium Priority)
```
From: david.park@techpartners.io
Subject: Potential distribution partnership

Hi NovaMart team,

I'm the Business Development Manager at TechPartners. We distribute consumer electronics across Southeast Asia and are looking to expand our product catalogue.

We'd love to explore a wholesale partnership with NovaMart. We currently work with 200+ retailers across 5 countries.

Would someone from your partnerships team be available for a call next week?

Best,
David Park
```

### Email 5: Order Status (Low Priority)
```
From: emma.thompson@example.com
Subject: Where is my order?

Hi there,

I placed an order 5 days ago (Order #NM-20269234) and the tracking hasn't updated since "Label Created". Could you check on the shipping status?

No rush, just wanted to make sure it wasn't lost.

Thanks!
Emma
```

### Email 6: Technical Support (Medium Priority)
```
From: alex.kumar@example.com
Subject: SmartHome Hub won't connect to WiFi after update

Hello support,

My SmartHome Hub (Model SH-200) was working fine until the automatic firmware update last night (v3.2.1). Now it won't connect to my WiFi network. I've tried:
- Restarting the hub
- Restarting my router
- Factory reset (didn't help)

All my smart devices are offline because of this. Is there a known issue with the latest update? Can I roll back to the previous firmware?

Thanks,
Alex
```

---

## 8. Topbar Component

The topbar appears on every demo page and provides navigation back to the main site.

```
┌──────────────────────────────────────────────────────────────┐
│  [AvailLogic Logo]  Workflow Simulator        [availlogic.com →] │
└──────────────────────────────────────────────────────────────┘
```

- **Left**: AvailLogic logo (small, links to `https://availlogic.com`).
- **Center**: Demo title "Workflow Simulator" (subtle, smaller text).
- **Right**: Text link "availlogic.com" with arrow icon, links to `https://availlogic.com`.
- **Style**: White background, thin bottom border, fixed top, height ~56px.

---

## 9. Bottom CTA Section

A banner at the bottom of the page encouraging conversion:

```
┌──────────────────────────────────────────────────────────────────┐
│                                                                  │
│   Want to automate your email workflows?                         │
│   We build custom AI automation solutions tailored to your       │
│   business processes.                                            │
│                                                                  │
│   [Book a Free Consultation →]  (links to calendly)              │
│   [Learn More →]  (links to availlogic.com/services/business-automation) │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

---

## 10. Testing Requirements

### Unit Tests
- `sampleEmails.ts`: Verify all 6 emails have required fields (from, subject, body).
- `api.ts`: Test request formatting and error handling.
- Classification parsing: Verify JSON response is correctly mapped to UI state.

### Integration Tests
- Cloudflare Function `/api/classify`: Test with valid input, empty input, oversized input, rate limit exceeded.
- Rate limiting: Verify counter increments and blocks after limit.

### Manual Verification
- Click each of the 6 pre-loaded emails and verify AI returns sensible classification.
- Enter a custom email in a non-English language and verify AI still processes it.
- Test on mobile viewport - single column layout, all elements accessible.
- Verify "Copy to Clipboard" works on suggested reply.
- Verify rate limit banner appears after exceeding limit.

---

## 11. Deployment

1. Create a new Cloudflare Pages project linked to the demo repo.
2. Set custom domain: `automation.availlogic.com`.
3. Add DNS CNAME record in Cloudflare for `automation` subdomain.
4. Set environment variables in Cloudflare Pages dashboard (see Section 6).
5. Create a KV namespace and bind it in `wrangler.toml`.
6. Deploy via `git push` to main branch (auto-deploy).

**Build Command**: `npm run build`
**Build Output Directory**: `dist`
**Node.js Version**: 20.x
