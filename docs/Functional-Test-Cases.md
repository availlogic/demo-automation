# Functional Test Cases Specification
## AI Email Classification & Automation Routing Simulator (Workflow Simulator)

**Document Status**: Baseline / Active (v1.0)  
**Target System**: `automation.availlogic.com`  
**Associated Documents**: [PRD.md](file:///Users/victorxu/projects/demo-automation/docs/PRD.md), [Screen-Specs.md](file:///Users/victorxu/projects/demo-automation/docs/Screen-Specs.md), [UI-Layouts.md](file:///Users/victorxu/projects/demo-automation/docs/UI-Layouts.md), [Test-Strategy.md](file:///Users/victorxu/projects/demo-automation/docs/Test-Strategy.md)

---

## 1. Overview

This document specifies the complete functional and UI test case suite for the Workflow Simulator. All test cases are deterministic, traceable to PRD and Screen Specs requirements, and formatted for direct execution by automated testing frameworks or manual QA testers.

---

## 2. Topbar & Header Navigation (`FT-TOPBAR`)

### FT-TOPBAR-01: Topbar Rendering & Brand Assets
- **Feature Name**: Topbar Header
- **Test Case ID**: `FT-TOPBAR-01`
- **Preconditions**: Browser loaded at `https://automation.availlogic.com`.
- **Steps**:
  1. Inspect topbar component at top of viewport.
  2. Verify AvailLogic logo image and link target on left side.
  3. Verify product title `"Workflow Simulator"` in center.
  4. Verify external link button `"availlogic.com →"` on right side.
- **Expected Result**: Topbar renders with fixed height (~56px), correct logo, title, and external link with `target="_blank"` pointing to `https://availlogic.com`.
- **Priority**: High

### FT-TOPBAR-02: Topbar Navigation Link Click
- **Feature Name**: Topbar Header
- **Test Case ID**: `FT-TOPBAR-02`
- **Preconditions**: Browser loaded at site root.
- **Steps**:
  1. Click the `"availlogic.com →"` link in topbar.
- **Expected Result**: Browser opens `https://availlogic.com` in a new tab without interrupting current simulator state.
- **Priority**: High

---

## 3. Email Inbox & Scenario Selection (`FT-INBOX`)

### FT-INBOX-01: Render 6 Pre-Loaded Sample Email Cards
- **Feature Name**: Pre-loaded Email Library
- **Test Case ID**: `FT-INBOX-01`
- **Preconditions**: Application loaded in default state.
- **Steps**:
  1. Inspect Email Inbox panel on left column.
  2. Count visible email scenario cards.
  3. Verify titles and priority badges for all 6 scenarios:
     - Scenario 1: Refund Request (High Priority)
     - Scenario 2: Product Inquiry (Low Priority)
     - Scenario 3: Complaint (Urgent Priority)
     - Scenario 4: Partnership Inquiry (Medium Priority)
     - Scenario 5: Order Status (Low Priority)
     - Scenario 6: Technical Support (Medium Priority)
- **Expected Result**: Exactly 6 pre-loaded scenarios render displaying sender handle, subject, snippet, and priority badge.
- **Priority**: Critical

### FT-INBOX-02: Scenario Selection & Body Expansion State
- **Feature Name**: Inbox Card Selection
- **Test Case ID**: `FT-INBOX-02`
- **Preconditions**: Scenario 1 selected by default.
- **Steps**:
  1. Click Scenario 3 ("Complaint - Angry customer").
  2. Inspect selection state highlights.
  3. Inspect expanded preview card.
- **Expected Result**: Scenario 3 card highlights with blue border/ring and active left accent bar. Preview pane updates to display full email details: From (`alex.m@example.com`), Subject, and complete email body text.
- **Priority**: Critical

### FT-INBOX-03: Workbench Mode Toggle Switch
- **Feature Name**: Custom Email Workbench Toggle
- **Test Case ID**: `FT-INBOX-03`
- **Preconditions**: Application loaded in "Sample Emails" tab mode.
- **Steps**:
  1. Click "Write Custom Email" tab toggle button.
- **Expected Result**: Pre-loaded inbox list hides. Custom workbench view renders containing Subject input field, Sender input field, and Email Body textarea with live character counter.
- **Priority**: Critical

---

## 4. Custom Email Workbench Input Validation (`FT-WORKBENCH`)

### FT-WORKBENCH-01: Character Counter & Max Limit Validation
- **Feature Name**: Custom Email Workbench
- **Test Case ID**: `FT-WORKBENCH-01`
- **Preconditions**: "Write Custom Email" tab active.
- **Steps**:
  1. Observe initial character counter reading (`0 / 2000`).
  2. Type 50 characters into the email body textarea.
  3. Paste a 2,050 character text block into the textarea.
- **Expected Result**: Character counter updates dynamically (e.g. `50 / 2000`). When 2,050 characters are pasted, input is truncated to exactly 2,000 characters, character counter displays `2000 / 2000`, and warning border/text highlights.
- **Priority**: High

### FT-WORKBENCH-02: Execution Button Disable on Empty Input
- **Feature Name**: Custom Input Validation
- **Test Case ID**: `FT-WORKBENCH-02`
- **Preconditions**: Custom workbench tab active with empty body textarea.
- **Steps**:
  1. Inspect "Run AI Automation" button state.
  2. Attempt to click "Run AI Automation".
- **Expected Result**: "Run AI Automation" button is visually disabled (`opacity: 0.5`, `cursor: not-allowed`). Click event is ignored.
- **Priority**: High

---

## 5. Execution Action & Loading States (`FT-EXEC`)

### FT-EXEC-01: Execution Button Trigger & Spinner Loading State
- **Feature Name**: Execution Action
- **Test Case ID**: `FT-EXEC-01`
- **Preconditions**: Scenario 1 selected or valid custom text entered.
- **Steps**:
  1. Click "Run AI Automation" button.
  2. Inspect button state during active API call.
- **Expected Result**: Button transitions to loading state: text changes to `"Analysing..."`, spinner icon rotates smoothly, button is disabled to prevent duplicate submissions, and subtle pulse animation occurs.
- **Priority**: Critical

---

## 6. Analysis Panel Rendering & Micro-Interactions (`FT-ANALYSIS`)

### FT-ANALYSIS-01: Classification Badges & Metadata Display
- **Feature Name**: Analysis Panel Badges
- **Test Case ID**: `FT-ANALYSIS-01`
- **Preconditions**: `/api/classify` returns HTTP 200 with valid classification payload.
- **Steps**:
  1. Inspect Classification Card in right column.
  2. Verify Intent badge, Confidence score, Priority badge, Sentiment badge, Department badge, and Tags.
- **Expected Result**:
  - Intent rendered as text (e.g., `Refund Request`).
  - Confidence percentage badge formatted cleanly (e.g., `96%`).
  - Priority badge color-coded (`high` -> Orange badge).
  - Sentiment badge state indicator (`frustrated`).
  - Department badge (`Customer Support`).
  - Tags rendered as 2-4 pill elements.
- **Priority**: Critical

### FT-ANALYSIS-02: Suggested Reply Card & Copy to Clipboard
- **Feature Name**: Suggested Reply Card
- **Test Case ID**: `FT-ANALYSIS-02`
- **Preconditions**: Classification complete and Suggested Reply rendered.
- **Steps**:
  1. Read suggested reply text in card.
  2. Click "Copy to Clipboard" button.
  3. Inspect button state transition.
  4. Paste clipboard contents into text editor.
- **Expected Result**: Clicking button copies exact reply text to system clipboard. Button changes to green checkmark state displaying `"Copied!"` for exactly 2.0 seconds before resetting to default state. Pasted text matches rendered reply text.
- **Priority**: Critical

### FT-ANALYSIS-03: Animated Audit Log Sequential Display
- **Feature Name**: Audit Log Animation
- **Test Case ID**: `FT-ANALYSIS-03`
- **Preconditions**: AI automation run completed.
- **Steps**:
  1. Observe Audit Log section at bottom of Analysis Panel.
  2. Inspect sequential timestamped entry rendering.
- **Expected Result**: Audit log entries animate sequentially into view with subtle fade/slide effect:
  - Step 1: `00:00 - Email received & payload validated`
  - Step 2: `00:12 - Intent & sentiment classified by AI`
  - Step 3: `00:15 - Department routing assigned`
  - Step 4: `00:18 - Suggested reply draft generated`
- **Priority**: High

---

## 7. Error States & Rate Limit Verification (`FT-ERROR`)

### FT-ERROR-01: HTTP 429 Rate Limit Banner Display
- **Feature Name**: Rate Limit Safeguard
- **Test Case ID**: `FT-ERROR-01`
- **Preconditions**: Edge API returns HTTP 429 (`RATE_LIMIT_EXCEEDED`).
- **Steps**:
  1. Trigger 21st request from same IP.
  2. Observe UI response.
- **Expected Result**: Toast/banner notification renders in amber/red alert style: `"Demo rate limit exceeded. You can make up to 20 requests per hour."`. Submit button disabled or paused.
- **Priority**: High

### FT-ERROR-02: HTTP 500 / Network Error Resilience
- **Feature Name**: Error Handling
- **Test Case ID**: `FT-ERROR-02`
- **Preconditions**: Server offline or network disconnected.
- **Steps**:
  1. Click "Run AI Automation".
- **Expected Result**: Button loading spinner stops. Error toast notification appears: `"Something went wrong. Please try again."`. Simulator state remains intact allowing user to retry.
- **Priority**: High

---

## 8. Bottom CTA Banner & Footer Conversion (`FT-CTA`)

### FT-CTA-01: Bottom CTA Banner Rendering & Link Targets
- **Feature Name**: Bottom CTA Banner
- **Test Case ID**: `FT-CTA-01`
- **Preconditions**: Scroll to bottom of simulator page.
- **Steps**:
  1. Verify headline `"Ready to Automate Your Operations?"`.
  2. Click `"Book a Free Consultation →"`.
  3. Click `"Learn More →"`.
- **Expected Result**:
  - `"Book a Free Consultation →"` opens `https://availlogic.com/contact` (or Calendly link) in new tab.
  - `"Learn More →"` opens `https://availlogic.com/services/business-automation` in new tab.
- **Priority**: High
