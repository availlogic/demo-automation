# API Specification Document
## AI Email Classification & Automation Routing Simulator (Workflow Simulator)

**Document Status**: Baseline / Implementation-Ready (v1.0)  
**Base URL**: `https://automation.availlogic.com/api`  
**Associated Documents**: [PRD.md](file:///Users/victorxu/projects/demo-automation/docs/PRD.md), [Architecture.md](file:///Users/victorxu/projects/demo-automation/docs/Architecture.md), [Database.md](file:///Users/victorxu/projects/demo-automation/docs/Database.md)

---

## 1. Overview & General Conventions

The Workflow Simulator API exposes serverless edge endpoints hosted on Cloudflare Pages Functions. All endpoints enforce strict JSON request/response formats, CORS restrictions, input validation, and IP-based rate limiting.

### 1.1 HTTP Headers

**Client Request Headers**:
- `Content-Type`: `application/json`
- `Accept`: `application/json`

**Server Response Headers**:
- `Content-Type`: `application/json; charset=utf-8`
- `Access-Control-Allow-Origin`: `https://automation.availlogic.com`
- `Access-Control-Allow-Methods`: `POST, OPTIONS`
- `Access-Control-Allow-Headers`: `Content-Type`

---

## 2. Endpoints

### 2.1 `POST /api/classify`

Classifies an incoming customer email by intent, priority, sentiment, and department, generates a context-aware draft response, and provides a 1-2 sentence reasoning.

#### 2.1.1 Request Specification

**HTTP Method**: `POST`  
**Endpoint**: `/api/classify`  
**Authentication**: None (Public demo endpoint protected by rate limiting)

**Request Body Schema**:

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "required": ["emailContent"],
  "properties": {
    "emailContent": {
      "type": "string",
      "minLength": 1,
      "maxLength": 2000,
      "description": "Full text of the customer email inquiry."
    },
    "emailSubject": {
      "type": "string",
      "minLength": 0,
      "maxLength": 200,
      "description": "Subject line of the email (optional)."
    },
    "emailFrom": {
      "type": "string",
      "minLength": 0,
      "maxLength": 100,
      "description": "Sender email address or name (optional)."
    }
  },
  "additionalProperties": false
}
```

**TypeScript Interface**:

```typescript
export interface ApiClassifyRequest {
  emailContent: string;
  emailSubject?: string;
  emailFrom?: string;
}
```

#### 2.1.2 Response Specification (200 OK)

**HTTP Status**: `200 OK`

**Response Body Schema**:

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "required": ["classification", "suggestedReply", "reasoning"],
  "properties": {
    "classification": {
      "type": "object",
      "required": ["intent", "intentConfidence", "priority", "sentiment", "department", "tags"],
      "properties": {
        "intent": {
          "type": "string",
          "enum": [
            "Product Inquiry",
            "Refund Request",
            "Complaint",
            "Order Status",
            "Technical Support",
            "Partnership Inquiry",
            "General Feedback",
            "Appointment Request"
          ]
        },
        "intentConfidence": {
          "type": "number",
          "minimum": 0.0,
          "maximum": 1.0,
          "description": "Confidence percentage as a float between 0.0 and 1.0."
        },
        "priority": {
          "type": "string",
          "enum": ["low", "medium", "high", "urgent"]
        },
        "sentiment": {
          "type": "string",
          "enum": ["positive", "neutral", "frustrated", "angry"]
        },
        "department": {
          "type": "string",
          "enum": ["Sales", "Customer Support", "Technical Team", "Management", "Partnerships"]
        },
        "tags": {
          "type": "array",
          "minItems": 2,
          "maxItems": 4,
          "items": { "type": "string" }
        }
      }
    },
    "suggestedReply": {
      "type": "string",
      "minLength": 10,
      "description": "Empathetic, professional AI-drafted reply text."
    },
    "reasoning": {
      "type": "string",
      "minLength": 10,
      "description": "1-2 sentence explanation of why the email was classified and routed this way."
    }
  }
}
```

**TypeScript Interface**:

```typescript
export type IntentType = 
  | 'Product Inquiry'
  | 'Refund Request'
  | 'Complaint'
  | 'Order Status'
  | 'Technical Support'
  | 'Partnership Inquiry'
  | 'General Feedback'
  | 'Appointment Request';

export type PriorityLevel = 'low' | 'medium' | 'high' | 'urgent';

export type SentimentType = 'positive' | 'neutral' | 'frustrated' | 'angry';

export type DepartmentType = 
  | 'Sales'
  | 'Customer Support'
  | 'Technical Team'
  | 'Management'
  | 'Partnerships';

export interface ClassificationMetadata {
  intent: IntentType;
  intentConfidence: number;
  priority: PriorityLevel;
  sentiment: SentimentType;
  department: DepartmentType;
  tags: string[];
}

export interface ApiClassifyResponse {
  classification: ClassificationMetadata;
  suggestedReply: string;
  reasoning: string;
}
```

---

## 3. Error Responses & HTTP Status Codes

All error responses return a standardized JSON structure.

```typescript
export interface ApiErrorResponse {
  error: string;
  code: string;
  details?: string;
  retryAfter?: number; // Only for HTTP 429
}
```

### 3.1 HTTP 400 Bad Request
Returned when payload validation fails (missing `emailContent`, content exceeds 2000 chars, invalid JSON).

```json
{
  "error": "Invalid request payload. 'emailContent' is required and must be under 2000 characters.",
  "code": "BAD_REQUEST"
}
```

### 3.2 HTTP 429 Too Many Requests
Returned by Cloudflare KV rate limiting middleware when a single IP exceeds the sliding window request threshold (`RATE_LIMIT_MAX` env variable, default: 20 requests per hour) within a rolling 3600-second window.

**Response Headers**:
- `Retry-After`: Dynamic value in seconds until the oldest request timestamp expires from the 1-hour window (e.g. `1800`).

```json
{
  "success": false,
  "error": "Rate limit exceeded. Maximum 20 classification requests allowed per hour.",
  "retryAfter": 1800
}
```

### 3.3 HTTP 502 Bad Gateway
Returned when the upstream Anthropic LLM API returns invalid JSON or malformed schema output.

```json
{
  "error": "Failed to parse structured AI response from upstream provider.",
  "code": "UPSTREAM_PARSING_ERROR"
}
```

### 3.4 HTTP 504 Gateway Timeout
Returned when the upstream LLM API call exceeds the 10-second timeout.

```json
{
  "error": "Upstream AI classification request timed out.",
  "code": "GATEWAY_TIMEOUT"
}
```

---

## 4. Upstream LLM System Prompt Contract

The edge function (`functions/api/classify.ts`) invokes the Anthropic API endpoint (`https://api.anthropic.com/v1/messages`) using the following system prompt and configuration:

**Anthropic Model**: `claude-sonnet-4-20250514`  
**Max Tokens**: `1000`  
**Temperature**: `0.2` (Low variance for consistent JSON classification)

### 4.1 System Prompt Text

```text
You are an enterprise AI email triage engine powering AvailLogic's Workflow Simulator demo.
Your job is to analyze incoming customer emails, classify their intent, priority, sentiment, and target department, draft a professional reply, and provide a 1-2 sentence rationale.

You MUST respond ONLY with a valid, raw JSON object adhering strictly to this structure (no markdown formatting, no ```json code blocks):

{
  "classification": {
    "intent": "<One of: 'Product Inquiry', 'Refund Request', 'Complaint', 'Order Status', 'Technical Support', 'Partnership Inquiry', 'General Feedback', 'Appointment Request'>",
    "intentConfidence": <Float between 0.80 and 0.99>,
    "priority": "<One of: 'low', 'medium', 'high', 'urgent'>",
    "sentiment": "<One of: 'positive', 'neutral', 'frustrated', 'angry'>",
    "department": "<One of: 'Sales', 'Customer Support', 'Technical Team', 'Management', 'Partnerships'>",
    "tags": ["<tag1>", "<tag2>", "<tag3>"]
  },
  "suggestedReply": "<Empathetic, clear 100-180 word reply addressing the customer's inquiry>",
  "reasoning": "<1-2 sentence concise explanation of why this classification and department routing was selected>"
}
```

---

## 5. Sample Request & Response Payload

### 5.1 Request Example

```http
POST /api/classify HTTP/1.1
Host: automation.availlogic.com
Content-Type: application/json

{
  "emailFrom": "sarah.chen@example.com",
  "emailSubject": "Broken product - need refund ASAP",
  "emailContent": "Hi,\n\nI ordered a wireless keyboard (Order #NM-20267812) last week and it arrived with several keys not working. I've tried troubleshooting but nothing helps. This is really frustrating as I need it for work.\n\nI'd like a full refund processed immediately. Please confirm within 24 hours.\n\nThanks,\nSarah"
}
```

### 5.2 Response Example (HTTP 200 OK)

```json
{
  "classification": {
    "intent": "Refund Request",
    "intentConfidence": 0.96,
    "priority": "high",
    "sentiment": "frustrated",
    "department": "Customer Support",
    "tags": ["refund", "defective-item", "urgent"]
  },
  "suggestedReply": "Dear Sarah,\n\nThank you for reaching out to us, and we sincerely apologize for the frustration caused by receiving a defective wireless keyboard.\n\nWe have initiated your refund request for Order #NM-20267812. Our support team will process a full refund to your original payment method within 24 hours. You do not need to worry about returning the defective keyboard.\n\nIf you have any further questions in the meantime, please reply directly to this email.\n\nBest regards,\nCustomer Support Team",
  "reasoning": "The customer explicitly requests an immediate refund for a defective product (Order #NM-20267812) received with non-working keys. The tone indicates frustration, justifying a High priority routing to Customer Support."
}
```
