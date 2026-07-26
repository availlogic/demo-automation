# Acceptance Criteria Specification
## AI Email Classification & Automation Routing Simulator (Workflow Simulator)

**Document Status**: Approved / Baseline (v1.0)  
**Target System**: `automation.availlogic.com`  
**Associated Documents**: [PRD.md](file:///Users/victorxu/projects/demo-automation/docs/PRD.md), [Screen-Specs.md](file:///Users/victorxu/projects/demo-automation/docs/Screen-Specs.md), [Visual-Guidelines.md](file:///Users/victorxu/projects/demo-automation/docs/Visual-Guidelines.md), [UI-Layouts.md](file:///Users/victorxu/projects/demo-automation/docs/UI-Layouts.md), [Test-Strategy.md](file:///Users/victorxu/projects/demo-automation/docs/Test-Strategy.md)

---

## 1. Overview

This document establishes the official Acceptance Criteria (AC) and Definition of Done (DoD) for every feature module of the Workflow Simulator. All criteria are deterministic, quantifiable, and traceable to PRD section 18.

---

## 2. Acceptance Criteria Baseline (PRD Traceability)

### AC-01: Topbar Navigation & Brand Verification
- **Feature Module**: Topbar Header (`FR-01`)
- **Acceptance Conditions**:
  - [ ] Fixed topbar header (~56px height) renders at the top of the viewport on all screen sizes.
  - [ ] Left side displays AvailLogic logo image linking to `https://availlogic.com`.
  - [ ] Center displays exact product title string `"Workflow Simulator"`.
  - [ ] Right side displays external link button `"availlogic.com →"` with `target="_blank"` attribute.
- **Definition of Done (DoD)**:
  - Header is fixed during scroll without layout shift.
  - Click on logo or external link opens correct AvailLogic domain in a new browser tab.
  - Verified across Chrome, Safari, Firefox, and Edge.

---

### AC-02: Scenario Library Rendering
- **Feature Module**: Pre-loaded Email Inbox (`FR-04`)
- **Acceptance Conditions**:
  - [ ] Inbox list displays exactly 6 pre-loaded sample email scenarios.
  - [ ] Scenarios cover 6 distinct business intents: Refund Request, Product Inquiry, Complaint, Partnership Inquiry, Order Status, and Technical Support.
  - [ ] Each scenario card displays sender handle, subject line, body preview snippet, and priority badge.
- **Definition of Done (DoD)**:
  - All 6 scenario cards render cleanly on page load.
  - Priority badge colors match Visual Guidelines (`low`: gray/blue, `medium`: amber, `high`: orange, `urgent`: red).

---

### AC-03: Scenario Card Selection & Preview Expansion
- **Feature Module**: Inbox Card Selection (`FR-05`)
- **Acceptance Conditions**:
  - [ ] Clicking any scenario card highlights the card with a blue border/ring and active left accent bar.
  - [ ] Selected email details expand into the main preview card, showing Sender, Subject, and full Body text.
  - [ ] Scenario 1 is selected by default on initial application load.
- **Definition of Done (DoD)**:
  - Only one scenario card maintains active selection state at any time.
  - Preview card text matches the selected scenario data without truncation.

---

### AC-04: Custom Email Workbench Validation
- **Feature Module**: Custom Email Workbench (`FR-06`, `FR-07`)
- **Acceptance Conditions**:
  - [ ] Clicking "Write Custom Email" tab toggle switches view from sample library to custom input form.
  - [ ] Form contains Subject input (`max 200 chars`), Sender input (`max 100 chars`), and Body textarea (`max 2000 chars`).
  - [ ] Live character counter updates dynamically (`X / 2000`).
  - [ ] Pasted or typed text exceeding 2,000 characters is automatically truncated to 2,000 characters.
  - [ ] "Run AI Automation" button is disabled when Body textarea is empty.
- **Definition of Done (DoD)**:
  - Textarea enforces strict 2,000 character hard cap.
  - Character counter turns amber/red when reaching limit.
  - Button state dynamically toggles between enabled and disabled based on input presence.

---

### AC-05: AI Execution Trigger & Loading State
- **Feature Module**: Execution Action (`FR-08`)
- **Acceptance Conditions**:
  - [ ] Clicking "Run AI Automation" initiates a `POST` request to `/api/classify`.
  - [ ] Button immediately enters loading state: text changes to `"Analysing..."`, spinner icon rotates, and button is disabled.
  - [ ] Total end-to-end execution latency remains under 2.0 seconds.
- **Definition of Done (DoD)**:
  - Loading animation runs smoothly without UI freeze.
  - Duplicate clicks during active request are prevented.

---

### AC-06: Classification Metadata & Badges Rendering
- **Feature Module**: Analysis Panel Classification (`FR-09`)
- **Acceptance Conditions**:
  - [ ] Successful HTTP 200 response renders 6 distinct metadata parameters:
    1. *Intent*: Valid enum text string.
    2. *Confidence Score*: Formatted percentage badge (e.g. `96%`).
    3. *Priority*: Color-coded badge (`low`, `medium`, `high`, `urgent`).
    4. *Sentiment*: State badge (`positive`, `neutral`, `frustrated`, `angry`).
    5. *Department*: Target team (`Sales`, `Customer Support`, `Technical Team`, `Management`, `Partnerships`).
    6. *Tags*: Array of 2–4 keyword tags.
- **Definition of Done (DoD)**:
  - Metadata badges render with correct color tokens and font styles.
  - Reasoning rationale displays 1–2 explanatory sentences.

---

### AC-07: Suggested Reply Draft & One-Click Copy
- **Feature Module**: Suggested Reply Card (`FR-10`)
- **Acceptance Conditions**:
  - [ ] Suggested Reply card populates with empathetic AI-drafted reply text.
  - [ ] Clicking "Copy to Clipboard" copies exact reply text to user's system clipboard.
  - [ ] Button displays a green checkmark state ("Copied!") for exactly 2.0 seconds upon click.
- **Definition of Done (DoD)**:
  - Clipboard API execution verified in modern browsers.
  - Button state smoothly transitions back to original label after 2 seconds.

---

### AC-08: Sequential Animated Audit Log
- **Feature Module**: Audit Log Component (`FR-12`)
- **Acceptance Conditions**:
  - [ ] Audit log section displays timestamped execution trail simulating routing steps.
  - [ ] Entries animate sequentially into view (e.g., `00:00`, `00:12`, `00:15`, `00:18`).
- **Definition of Done (DoD)**:
  - Animations run with CSS transitions or Framer Motion without frame drop.

---

### AC-09: Per-IP Rate Limiting & HTTP 429 Error Handling
- **Feature Module**: Cloudflare KV Rate Limiting (`FR-16`, `BR-01`)
- **Acceptance Conditions**:
  - [ ] Cloudflare KV middleware limits requests to max 20 per rolling 1-hour (3,600,000 ms) window per IP using Sliding Window Log timestamp arrays.
  - [ ] Exceeding limit returns HTTP 429 with dynamic `Retry-After` header indicating remaining seconds.
  - [ ] UI renders clear alert banner: `"Demo rate limit exceeded. You can make up to 20 requests per hour."`.
- **Definition of Done (DoD)**:
  - Timestamp array filtering and 3600s key cleanup TTL verified.
  - Fail-open fallback verified in case of KV service errors.
  - User cannot submit additional classification requests while rate limited.

---

### AC-10: Responsive Layout & Mobile Compliance
- **Feature Module**: UI Layouts & Responsiveness (`NFR-03`)
- **Acceptance Conditions**:
  - [ ] Desktop viewports (>=1024px) render 2-column layout (Inbox Left, Analysis Right).
  - [ ] Mobile viewports (<768px) render single-column vertical stacked layout.
  - [ ] Zero horizontal scrollbars present at 375px viewport width.
- **Definition of Done (DoD)**:
  - Verified responsive grid across Desktop (1280px), Tablet (768px), and Mobile (375px).
