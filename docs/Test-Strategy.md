# Test Strategy Specification
## AI Email Classification & Automation Routing Simulator (Workflow Simulator)

**Document Status**: Baseline / Active (v1.0)  
**Target System**: `automation.availlogic.com`  
**Parent Brand**: AvailLogic (`availlogic.com`)  
**Associated Documents**: [PRD.md](file:///Users/victorxu/projects/demo-automation/docs/PRD.md), [Architecture.md](file:///Users/victorxu/projects/demo-automation/docs/Architecture.md), [API_Spec.md](file:///Users/victorxu/projects/demo-automation/docs/API_Spec.md), [Database.md](file:///Users/victorxu/projects/demo-automation/docs/Database.md), [User-Flows.md](file:///Users/victorxu/projects/demo-automation/docs/User-Flows.md)

---

## 1. Executive Overview & Quality Mission

The quality mission for the **Workflow Simulator** is to ensure a flawless, ultra-fast (<2.0s latency), zero-friction B2B demonstration experience for prospective enterprise buyers. Because the application serves as AvailLogic's primary top-of-funnel lead generation tool, any functional failure, unhandled API error, latency lag, or visual glitch directly impairs brand trust and lead conversion.

This document establishes the overarching test architecture, test levels, risk-based coverage models, automation parameters, quality gates, and TDD alignment rules for down-stream coding agents and QA automation frameworks.

---

## 2. Upstream Audit & Cross-Domain Issue Log

During cross-domain audit and verification across product, architecture, API, and UI design specifications, the following issue baseline was established:

| Issue ID | Severity | Category | Description | Mitigation & Test Strategy Alignment |
| :--- | :--- | :--- | :--- | :--- |
| **ISS-01** | LOW | API ↔ UI | `API_Spec.md` defines 4 distinct HTTP error codes (`400 BAD_REQUEST`, `429 RATE_LIMIT_EXCEEDED`, `502 UPSTREAM_PARSING_ERROR`, `504 GATEWAY_TIMEOUT`), whereas `PRD.md` focuses primarily on `RATE_LIMIT_EXCEEDED` and general toast error. | Test strategy mandates client-side toast and banner validation for all 4 distinct HTTP status codes to prevent fallback ambiguity. |
| **ISS-02** | LOW | KV ↔ Rate Limit | `Database.md` rate limiting specifies fallback defaults (`RATE_LIMIT_MAX_REQUESTS: 20`, `RATE_LIMIT_WINDOW_SECONDS: 3600`), aligning with `API_Spec.md` 429 response `Retry-After: 3600`. | Integration test suite will explicitly validate KV TTL expiration and Header enforcement. |
| **ISS-03** | INFORMATIONAL | Data Privacy | PRD specifies a Zero Storage Guarantee (`BR-03`). No customer email body text or PII is written to KV, database logs, or analytics. | Security & Integration tests will audit edge function memory boundaries to confirm no PII retention. |

---

## 3. Test Levels & Boundaries

```mermaid
flowchart TD
    subgraph Test Suite Hierarchy
        L1[Unit Testing Scope] --> L2[Integration Testing Scope]
        L2 --> L3[System & E2E Testing Scope]
        L3 --> L4[Acceptance & Quality Gates]
    end
```

### 3.1 Unit Testing Level
- **Scope Definition**: Isolated testing of pure utility functions, payload validators, data mappers, character counters, and UI component state logic.
- **Key Modules**:
  - `src/utils/validators.ts`: Input sanitization and length validation (`1-2000` chars for body, max `200` for subject, max `100` for sender).
  - `src/utils/formatters.ts`: Percentage formatting (`0.94` -> `94%`), priority badge color mapping.
  - `src/components/Inbox`: Scenario selection state transitions.
  - `src/components/AnalysisPanel`: Timestamp offset calculation for audit logs.
- **Execution Constraints**: Fast execution (<5ms per test), running in-memory without network calls or external mocks.

### 3.2 Integration Testing Level
- **Scope Definition**: System boundary verification testing interactions between component layers:
  - Frontend React state ↔ Edge API HTTP client.
  - Cloudflare Pages Edge middleware ↔ Cloudflare KV rate limiting binding (`RATE_LIMIT_KV`).
  - Edge Function (`/api/classify`) ↔ Anthropic Claude API (`claude-sonnet-4-20250514`).
- **Key Modules**:
  - `functions/api/classify.ts` execution runner.
  - Rate limiting KV key lifecycle (`rate:{ip}`) and 3600s TTL.
  - Anthropic JSON response schema validation and fallback error mapping.

### 3.3 System & End-to-End (E2E) Testing Level
- **Scope Definition**: Complete user journey validation in real headless browser environments (Playwright / Chromium).
- **Key Scenarios**:
  - Pre-loaded scenario execution (select, run, inspect results, copy draft, click CTA).
  - Custom email input workbench execution.
  - Rate limit threshold triggering (20 requests/hour limit).
  - Responsive viewport layout validation (Desktop 1280px vs Mobile 375px).

---

## 4. Coverage Model & Risk-Based Prioritization

### 4.1 Feature Coverage Mapping Matrix

| PRD Module | Feature Area | Risk Level | Target Coverage | Business Impact |
| :--- | :--- | :--- | :--- | :--- |
| **Topbar & CTAs** | Brand Navigation & Consultation Links | **High** | 100% E2E / Functional | Lead conversion drop if CTAs fail. |
| **Pre-loaded Inbox** | 6 Pre-loaded Email Scenarios | **Critical** | 100% Functional | Immediate proof-of-value for 90% of visitors. |
| **Custom Workbench**| Custom Email Textarea Input | **High** | 100% Functional / Integration | Proof-of-value for custom enterprise buyers. |
| **Edge API `/api/classify`**| AI Triage Inference & JSON Parsing | **Critical** | 100% Integration | Core value delivery engine. |
| **Cloudflare KV** | Per-IP Rate Limiting | **Medium** | 100% Integration | Protection against API quota exhaustion. |
| **Analysis Panel** | Badges, Draft Reply, Clipboard Copy | **High** | 100% Functional | Perception of AI accuracy and usability. |
| **Audit Log** | Step-by-Step Timestamped Animation | **Medium** | 100% Functional | Demonstrates routing transparency. |

### 4.2 Risk Matrix & Testing Focus

```
     HIGH IMPACT  │ [Critical] API / Triage Triage    │ [High] Pre-loaded Scenarios & CTAs
                  │ - Edge Function JSON parsing      │ - Draft Copy to Clipboard
                  │ - Rate Limiting KV Protection     │ - Consultation Booking Flow
                  ├───────────────────────────────────┼────────────────────────────────────
      LOW IMPACT  │ [Low] Static Footers / Text       │ [Medium] Custom Textarea Limits
                  │ - Visual Padding & Typography     │ - Audit Log Timing Animation
                  └───────────────────────────────────┴────────────────────────────────────
                                 LOW FREQUENCY                     HIGH FREQUENCY
```

---

## 5. Automation Strategy & TDD Workflow Alignment

### 5.1 Automated vs. Manual Testing Breakdown

- **Automated Testing (100% CI Coverage)**:
  - Unit tests for validation, formatters, state logic.
  - Integration tests for `/api/classify` payloads, Anthropic prompt JSON schema parsing, and Cloudflare KV mock tests.
  - E2E tests for main user journeys, copy-to-clipboard actions, CTA link targets, and viewport responsiveness.
- **Manual QA Testing (Exploratory / Visual Polish)**:
  - Real-device tactile verification on iOS Safari and Android Chrome.
  - Aesthetic inspection of micro-animations, glassmorphism highlights, and typography rendering.
  - Multi-lingual custom prompt testing (German, French, Spanish customer inquiries).

### 5.2 Test-Driven Development (TDD) Mandate for Coding Agents

All downstream feature implementation must adhere strictly to TDD:
1. **RED Phase**: Write failing unit or integration tests matching the specifications in `Functional-Test-Cases.md` and `Integration-Test-Cases.md`.
2. **GREEN Phase**: Write minimal production code to pass the tests.
3. **REFACTOR Phase**: Refactor for performance, cleanliness, and strict TypeScript safety without altering behavior.

---

## 6. Quality Gates & Release Criteria

```mermaid
flowchart LR
    Dev[Development / TDD] --> Gate1{Entry Gate: Local CI}
    Gate1 -->|Pass| Staging[Staging Environment]
    Staging --> Gate2{Exit Gate: Release Readiness}
    Gate2 -->|Pass| Production[Production Deploy]
```

### 6.1 Entry Quality Gates (Local / PR Level)
- [ ] 100% of Unit and Integration test cases passing.
- [ ] Zero TypeScript compiler errors (`tsc --noEmit`).
- [ ] ESLint / Prettier code compliance with zero warnings.
- [ ] Client-side bundle size under 150KB gzipped.

### 6.2 Exit Quality Gates (Staging / Production Release Readiness)
- [ ] 100% E2E test scenarios passing across Desktop and Mobile viewports.
- [ ] Sub-2.0 second end-to-end API latency verified on Cloudflare Pages environment.
- [ ] Zero persistence of email body text in Cloudflare KV or system logs (Security Audit Pass).
- [ ] Successful execution of 20-request IP rate limit enforcement triggering HTTP 429.
