# E2E Test Scenarios Specification
## AI Email Classification & Automation Routing Simulator (Workflow Simulator)

**Document Status**: Baseline / Active (v1.0)  
**Target System**: `automation.availlogic.com`  
**Associated Documents**: [User-Flows.md](file:///Users/victorxu/projects/demo-automation/docs/User-Flows.md), [PRD.md](file:///Users/victorxu/projects/demo-automation/docs/PRD.md), [Screen-Specs.md](file:///Users/victorxu/projects/demo-automation/docs/Screen-Specs.md), [Test-Strategy.md](file:///Users/victorxu/projects/demo-automation/docs/Test-Strategy.md)

---

## 1. Overview

This document specifies full end-to-end (E2E) browser automation scenarios for the Workflow Simulator. Scenarios simulate real user interactions in headless web browsers (Playwright / Chromium), tracing complete multi-step user journeys from initial landing through AI classification execution, audit log inspection, reply draft copying, and lead conversion CTAs.

---

## 2. E2E Scenario Matrix

```mermaid
flowchart TD
    Journey1[E2E-01: Pre-loaded Scenario Execution] --> CTA1[Conversion: Consultation CTA]
    Journey2[E2E-02: Custom Workbench Submission] --> CTA2[Conversion: Reply Copy & Lead CTA]
    Journey3[E2E-03: Rate Limit Enforcement] --> Shield[Protection: 429 Safeguard]
    Journey4[E2E-04: Viewport & Responsive Layout] --> Layout[UX: Mobile vs Desktop]
```

---

## 3. End-to-End Scenarios

### E2E-01: Primary Flow - Pre-Loaded Email Triage & Consultation Conversion
- **User Story Mapping**: `US-01`, `US-02`, `US-03`, `US-04`, `US-06`, `US-08`
- **Target Persona**: Sarah Chen (Operations Manager)
- **Viewport**: Desktop (1280 x 800)
- **Steps**:
  1. **Landing**: Navigate to `https://automation.availlogic.com`. Verify topbar title, intro banner, 6 pre-loaded inbox items, and empty right-hand Analysis Panel.
  2. **Scenario Selection**: Click Email 1 (`"Refund Request - Broken product ASAP"`).
     - *Verification*: Scenario 1 card turns active blue. Main preview pane displays sender (`sarah.chen@example.com`), subject, and body text.
  3. **AI Execution**: Click `"Run AI Automation"`.
     - *Verification*: Button enters loading state (`"Analysing..."` with spinner).
  4. **Analysis Rendering**: Wait for API completion (<2.0s).
     - *Verification*:
       - Classification Card renders Intent (`Refund Request`), Confidence (`94-99%`), Priority (`high` badge), Sentiment (`frustrated`), Department (`Customer Support`), and Tags.
       - Reasoning display renders 1-2 sentence explanation.
       - Suggested Reply populates with empathetic customer reply draft.
       - Audit log renders animated sequential timestamps (`00:00` to `00:18`).
  5. **Clipboard Action**: Click `"Copy to Clipboard"` button on reply card.
     - *Verification*: Button displays green checkmark state (`"Copied!"`) for 2.0s. Browser clipboard contains exact reply text.
  6. **Conversion Action**: Scroll to bottom CTA banner and click `"Book a Free Consultation →"`.
     - *Verification*: Browser opens `https://availlogic.com/contact` in a new tab.
- **Outcome**: Successful end-to-end primary conversion path verified.
- **Priority**: Critical

---

### E2E-02: Secondary Flow - Custom Email Workbench Execution
- **User Story Mapping**: `US-05`, `US-02`, `US-03`, `US-04`
- **Target Persona**: Elena Rostova (SME Business Owner)
- **Viewport**: Desktop (1280 x 800)
- **Steps**:
  1. **Landing & Navigation**: Navigate to site root. Click `"Write Custom Email"` tab toggle in inbox header.
     - *Verification*: Pre-loaded scenario list hides. Custom workbench textarea and input fields display. Character counter reads `0 / 2000`.
  2. **Data Input**: Enter custom email parameters:
     - Sender: `director@techpartners.io`
     - Subject: `Urgent B2B Partnership Inquiry`
     - Body: `"Hello AvailLogic team, We are interested in integrating your business automation platform into our enterprise suite. Please send partnership details and schedule a call."`
     - *Verification*: Live character counter updates dynamically (`176 / 2000`). "Run AI Automation" button becomes active.
  3. **AI Execution**: Click `"Run AI Automation"`.
  4. **Analysis Verification**:
     - *Verification*: Edge API evaluates custom body. Analysis Panel renders Intent (`Partnership Inquiry`), Priority (`medium`), Department (`Partnerships`), and tailored reply draft.
  5. **Re-submission Validation**: Clear textarea and enter new short text. Re-run automation.
     - *Verification*: Analysis Panel updates dynamically with new metadata.
- **Outcome**: Custom workbench accurately processes arbitrary client inquiries.
- **Priority**: Critical

---

### E2E-03: Safeguard Flow - IP Rate Limit Enforcement
- **User Story Mapping**: `US-07`
- **Viewport**: Desktop (1280 x 800)
- **Preconditions**: Mock backend or Cloudflare KV initialized with 20 existing requests from test IP.
- **Steps**:
  1. Navigate to simulator site.
  2. Select any sample email and click `"Run AI Automation"`.
  3. Edge function evaluates KV counter (`21 >= 20`) and returns HTTP `429 Too Many Requests`.
  4. Inspect UI response.
     - *Verification*: Red/Amber rate limit warning notification renders: `"Demo rate limit exceeded. You can make up to 20 requests per hour."`. Submit button is paused or disabled.
  5. Click bottom CTA `"Book a Free Consultation →"`.
     - *Verification*: Lead conversion CTAs remain fully clickable even when rate limited.
- **Outcome**: System prevents API quota abuse while guiding rate-limited visitors to sales channels.
- **Priority**: High

---

### E2E-04: Responsive Viewport & Mobile Experience (`E2E-MOBILE`)
- **User Story Mapping**: `NFR-03`, `AC-10`
- **Viewport**: Mobile Viewport (375 x 812 - iPhone 13 / Mobile Chrome)
- **Steps**:
  1. Set browser viewport size to 375px width. Navigate to simulator site.
  2. Inspect layout hierarchy.
     - *Verification*: Layout collapses gracefully from 2-column desktop grid to single-column vertical stack. Topbar title and navigation remain fully legible without horizontal scrollbars.
  3. Select Email 2 (`"Product Inquiry"`) and click `"Run AI Automation"`.
     - *Verification*: Analysis Panel renders below the inbox section. Classification cards, reply text, copy button, and CTAs adapt cleanly to single-column width.
  4. Test touch interaction on `"Copy to Clipboard"` and CTA links.
     - *Verification*: Touch targets meet minimum size requirements (>=44px height).
- **Outcome**: Simulator delivers a responsive experience across all screen devices.
- **Priority**: High
