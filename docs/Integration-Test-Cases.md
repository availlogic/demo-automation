# Integration Test Cases Specification
## AI Email Classification & Automation Routing Simulator (Workflow Simulator)

**Document Status**: Baseline / Active (v1.0)  
**Target Endpoint**: `POST /api/classify`  
**Associated Documents**: [API_Spec.md](file:///Users/victorxu/projects/demo-automation/docs/API_Spec.md), [Architecture.md](file:///Users/victorxu/projects/demo-automation/docs/Architecture.md), [Database.md](file:///Users/victorxu/projects/demo-automation/docs/Database.md), [Test-Strategy.md](file:///Users/victorxu/projects/demo-automation/docs/Test-Strategy.md)

---

## 1. Overview

This document specifies system boundary and integration test scenarios for the Workflow Simulator backend edge functions (`functions/api/classify.ts`), Cloudflare KV rate limiting middleware (`RATE_LIMIT_KV`), and external LLM provider integrations (Anthropic Claude API).

---

## 2. API Contract & Schema Validation (`IT-CONTRACT`)

### IT-CONTRACT-01: Valid Payload Success Contract (`POST /api/classify`)
- **Integration Boundary**: Frontend HTTP Client ↔ Cloudflare Edge Function.
- **Test ID**: `IT-CONTRACT-01`
- **Request Payload**:
  ```json
  {
    "emailFrom": "sarah.chen@example.com",
    "emailSubject": "Broken product - need refund ASAP",
    "emailContent": "Hi, I ordered a wireless keyboard last week and keys don't work. Requesting refund."
  }
  ```
- **Execution Verification**:
  1. POST payload to `/api/classify`.
  2. Verify HTTP response status code `200 OK`.
  3. Validate response JSON schema strictly matches `ApiClassifyResponse` interface:
     - `classification.intent` MUST be one of 8 allowed enum values.
     - `classification.intentConfidence` MUST be float between `0.0` and `1.0`.
     - `classification.priority` MUST be one of `['low', 'medium', 'high', 'urgent']`.
     - `classification.sentiment` MUST be one of `['positive', 'neutral', 'frustrated', 'angry']`.
     - `classification.department` MUST be one of `['Sales', 'Customer Support', 'Technical Team', 'Management', 'Partnerships']`.
     - `classification.tags` MUST be array of 2-4 strings.
     - `suggestedReply` MUST be non-empty string (>10 chars).
     - `reasoning` MUST be non-empty string (>10 chars).
- **Expected Result**: HTTP Status 200 OK with strict JSON schema compliance.
- **Priority**: Critical

### IT-CONTRACT-02: Missing Required Field Payload Validation (`400 Bad Request`)
- **Integration Boundary**: Edge Middleware ↔ Request Body Validator.
- **Test ID**: `IT-CONTRACT-02`
- **Request Payload**:
  ```json
  {
    "emailSubject": "Missing email content body"
  }
  ```
- **Execution Verification**:
  1. Send POST request missing mandatory `emailContent` field.
  2. Verify HTTP status `400 Bad Request`.
  3. Validate error JSON response structure:
     ```json
     {
       "error": "Invalid request payload. 'emailContent' is required and must be under 2000 characters.",
       "code": "BAD_REQUEST"
     }
     ```
- **Expected Result**: HTTP Status 400 Bad Request with code `BAD_REQUEST`.
- **Priority**: High

### IT-CONTRACT-03: Exceeded Character Limit Payload Validation (`400 Bad Request`)
- **Integration Boundary**: Edge Middleware ↔ Request Body Validator.
- **Test ID**: `IT-CONTRACT-03`
- **Request Payload**: `emailContent` populated with string of length 2,001 characters.
- **Execution Verification**:
  1. Send POST request with 2,001 character string.
  2. Verify HTTP status `400 Bad Request`.
- **Expected Result**: HTTP Status 400 Bad Request rejecting payload exceeding maximum 2,000 char threshold.
- **Priority**: High

---

## 3. Cloudflare KV Rate Limiting Integration (`IT-KV`)

### IT-KV-01: IP Counter Increment & Window Enforcement
- **Integration Boundary**: Cloudflare Pages Function Middleware ↔ `RATE_LIMIT_KV` Store.
- **Test ID**: `IT-KV-01`
- **Preconditions**: Mock IP `203.0.113.50` has zero existing requests in KV.
- **Execution Verification**:
  1. Send sequential POST requests from IP `203.0.113.50`.
  2. Inspect KV key `rate:203.0.113.50` value after each call.
  3. Confirm counter increments monotonically (`1`, `2`, `3` ... `20`).
  4. Confirm KV key TTL is set to `3600` seconds on creation.
- **Expected Result**: KV accurately maintains counter state per IP with 3,600s auto-expiry.
- **Priority**: Critical

### IT-KV-02: Rate Limit Threshold Breach (`429 Too Many Requests`)
- **Integration Boundary**: Rate Limiting Middleware ↔ Client Response Header.
- **Test ID**: `IT-KV-02`
- **Preconditions**: Mock IP `203.0.113.50` counter at `20` in KV.
- **Execution Verification**:
  1. Send 21st POST request from IP `203.0.113.50`.
  2. Verify HTTP response status `429 Too Many Requests`.
  3. Inspect HTTP response headers for `Retry-After: 3600`.
  4. Validate JSON payload:
     ```json
     {
       "error": "Demo rate limit exceeded. You can make up to 20 requests per hour.",
       "code": "RATE_LIMIT_EXCEEDED",
       "retryAfter": 3600
     }
     ```
- **Expected Result**: Requests beyond 20 per hour per IP are blocked at edge before invoking Anthropic API.
- **Priority**: Critical

---

## 4. Upstream Anthropic LLM Integration & Fault Tolerance (`IT-LLM`)

### IT-LLM-01: System Prompt Compliance & Temperature Configuration
- **Integration Boundary**: Edge Function (`functions/api/classify.ts`) ↔ Anthropic Messages API.
- **Test ID**: `IT-LLM-01`
- **Execution Verification**:
  1. Intercept outbound API request to `https://api.anthropic.com/v1/messages`.
  2. Verify payload headers contain `x-api-key` and `anthropic-version`.
  3. Verify request body specifies model `claude-sonnet-4-20250514`, `max_tokens: 1000`, and `temperature: 0.2`.
  4. Verify system prompt includes strict JSON formatting instructions and valid enum constraints.
- **Expected Result**: Outbound LLM payload strictly conforms to API_Spec section 4 system prompt contract.
- **Priority**: High

### IT-LLM-02: Upstream Malformed JSON Resilience (`502 Bad Gateway`)
- **Integration Boundary**: Anthropic Response Handler ↔ Edge Function Error Transformer.
- **Test ID**: `IT-LLM-02`
- **Preconditions**: Mock Anthropic API response to return plain text string or invalid JSON snippet.
- **Execution Verification**:
  1. Trigger `/api/classify`.
  2. Simulate Anthropic API returning malformed response (e.g. `"Sorry, I cannot process this."`).
  3. Verify edge function catches JSON parse error gracefully.
  4. Confirm server returns HTTP status `502 Bad Gateway` with code `UPSTREAM_PARSING_ERROR`.
- **Expected Result**: Server handles malformed upstream AI output without crashing edge worker.
- **Priority**: High

### IT-LLM-03: Gateway Timeout Resilience (`504 Gateway Timeout`)
- **Integration Boundary**: Anthropic Fetch Client ↔ AbortController Timeout.
- **Test ID**: `IT-LLM-03`
- **Preconditions**: Mock Anthropic API call delay exceeding 10,000ms.
- **Execution Verification**:
  1. Trigger `/api/classify`.
  2. Delay upstream API response past 10 seconds.
  3. Verify `AbortController` triggers timeout abort.
  4. Confirm server returns HTTP status `504 Gateway Timeout` with code `GATEWAY_TIMEOUT`.
- **Expected Result**: Long-running upstream requests abort at 10s timeout threshold.
- **Priority**: High

---

## 5. Security, Headers & Zero-Storage Audit (`IT-SEC`)

### IT-SEC-01: Zero Storage Privacy Audit
- **Integration Boundary**: Edge Worker Context ↔ Persistence Services.
- **Test ID**: `IT-SEC-01`
- **Execution Verification**:
  1. Submit sensitive test email containing sample name and email address.
  2. Inspect Cloudflare KV namespace `RATE_LIMIT_KV`.
  3. Inspect edge function log streams.
- **Expected Result**: No submitted email text, subject, or PII is saved to KV or logged in console logs. Only IP rate counters exist.
- **Priority**: Critical

### IT-SEC-02: CORS & Environment Variable Leakage Check
- **Integration Boundary**: HTTP Headers & Client JS Bundle.
- **Test ID**: `IT-SEC-02`
- **Execution Verification**:
  1. Inspect response headers for `Access-Control-Allow-Origin`.
  2. Scan client-side JavaScript build output (`dist/assets/*.js`) for `ANTHROPIC_API_KEY` string.
- **Expected Result**: CORS restricted to `https://automation.availlogic.com`. Zero API keys present in client frontend bundle.
- **Priority**: Critical
