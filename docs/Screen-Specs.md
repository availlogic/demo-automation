# Screen Specifications & Component Definitions
## AI Email Classification & Automation Routing Simulator (Workflow Simulator)

**Document Version**: 1.0  
**Target Subdomain**: `automation.availlogic.com`  
**Parent Brand**: AvailLogic (`availlogic.com`)  
**Associated Documents**: [PRD.md](file:///Users/victorxu/projects/demo-automation/docs/PRD.md), [User-Flows.md](file:///Users/victorxu/projects/demo-automation/docs/User-Flows.md), [Visual-Guidelines.md](file:///Users/victorxu/projects/demo-automation/docs/Visual-Guidelines.md), [UI-Layouts.md](file:///Users/victorxu/projects/demo-automation/docs/UI-Layouts.md)

---

## 1. Overview & Screen Architecture

The **Workflow Simulator** is designed as a high-density, single-page application (SPA) workbench. It eliminates unnecessary page loads or routing complexity, allowing visitors to test AI classification and routing in real time on a unified screen layout.

### 1.1 Screen Purpose
- Provide an ungated, interactive proof-of-concept for SME operations managers to evaluate LLM-driven email classification, department routing, priority scoring, sentiment detection, and draft response generation.

### 1.2 User Goals
- Interactively test 6 pre-loaded customer inquiry scenarios.
- Paste custom enterprise emails to verify AI capability on arbitrary text.
- Evaluate AI accuracy, speed, draft quality, and timestamped routing audit steps.
- Click call-to-action touchpoints to book an automation consultation with AvailLogic.

### 1.3 Key Screen Regions
1. **Header Region**: Fixed Topbar Navigation.
2. **Hero Region**: Intro Banner with value proposition header.
3. **Primary Workbench Region**:
   - **Left Column (45% width on desktop)**: Email Inbox (Pre-loaded Library + Custom Email Workbench).
   - **Right Column (55% width on desktop)**: Real-time Analysis Panel (Classification, Suggested Reply, Reasoning, Audit Log).
4. **Footer Region**: Bottom Conversion CTA Banner.

---

## 2. Component Specifications

### 2.1 Topbar Component (`Topbar.tsx`)

#### Purpose
Enforce parent brand identity (`AvailLogic`) and provide seamless external navigation back to the primary agency site.

#### Visual Layout & Positioning
- **Height**: Fixed 56px (`h-14`).
- **Positioning**: Sticky top (`sticky top-0 z-50`), full width, white background (`bg-white`), bottom border (`border-b border-slate-200`).
- **Sub-elements**:
  - *Left*: AvailLogic SVG Logo icon + brand mark text (`AvailLogic`), linking to `https://availlogic.com`.
  - *Center*: Product Title badge (`Workflow Simulator`).
  - *Right*: External Link (`availlogic.com →`) opening in a new browser tab (`target="_blank"`).

#### States
- **Default**: White background with subtle Slate-200 border.
- **Hover (Links)**: Brand mark and right link transition to Blue-600 (`color: #2563EB`).
- **Focus State**: Visible ring outline (`outline-2 outline-blue-600`) for keyboard accessibility.

---

### 2.2 Intro Banner Component (`IntroBanner.tsx`)

#### Purpose
Orient visitors immediately upon arrival, explaining the interactive workflow simulator in under 5 seconds.

#### Visual Layout & Elements
- **Container**: Slate-50 background (`bg-slate-50`), rounded corners (`rounded-xl`), subtle border (`border border-slate-200`), padding (`p-6 mb-6`).
- **Elements**:
  - *Badge*: Small pill badge (`"LIVE DEMO"` - Emerald-100 bg, Emerald-700 text).
  - *Main Heading (`h1`)*: `"AI Email Classification & Automation Routing Simulator"`.
  - *Subtitle*: `"Experience how large language models parse incoming customer inquiries, detect intent & sentiment, assign department routing, and draft response replies in real time."`.

---

### 2.3 Email Inbox Component (`EmailInbox.tsx` & `EmailItem.tsx`)

#### Purpose
Allow visitors to browse, preview, and select from 6 pre-loaded scenario emails or switch to custom text input.

#### Controls & Sub-components
- **Tab Toggle Switch**:
  - Option 1: `"Sample Scenarios (6)"` [Default active]
  - Option 2: `"Write Custom Email"`
- **Pre-Loaded Scenario List**: Renders 6 interactive scenario cards:
  1. *Refund Request - Broken product ASAP* (Sender: `sarah.chen@example.com`)
  2. *Question about UltraScreen 27" monitor* (Sender: `james.wilson@example.com`)
  3. *THIRD time contacting about wrong delivery* (Sender: `maria.lopez@example.com`)
  4. *Potential distribution partnership* (Sender: `david.park@techpartners.io`)
  5. *Where is my order?* (Sender: `emma.thompson@example.com`)
  6. *SmartHome Hub won't connect to WiFi* (Sender: `alex.kumar@example.com`)

#### Scenario Card Component (`EmailItem.tsx`)
- **Structure**: Compact card with left accent bar indicator, sender email, subject title, and 1-line body snippet.
- **States**:
  - *Unselected*: White background, Slate-200 border, neutral indicator.
  - *Hover*: Soft Slate-50 background, border transitions to Slate-300.
  - *Selected (Active)*: Highlighted with Blue-50 background (`bg-blue-50/50`), Blue-600 ring border (`border-blue-600`), active left indicator bar (`bg-blue-600`).
- **Expanded Preview View**: Clicking a card expands the view below the list to reveal:
  - Header: `From: <email>`, `Subject: <subject>`
  - Body Container: Full formatted email text in Slate-800 typography.

---

### 2.4 Custom Email Workbench Component (`CustomWorkbench.tsx`)

#### Purpose
Provide a clean form interface for users to paste real customer inquiry text from their own enterprise inbox.

#### Sub-elements & Inputs
1. **From Field**: Input text field (Optional, max 100 chars, placeholder: `customer@company.com`).
2. **Subject Line Field**: Input text field (Optional, max 200 chars, placeholder: `Enter customer email subject...`).
3. **Email Content Field**: Textarea element (Required, min 1 char, max 2000 chars, placeholder: `Paste or type a customer email inquiry here...`).
4. **Live Character Counter**: Text indicator displaying `currentLength / 2000` chars. Turns Amber if > 1800 chars, Red if > 2000 chars.
5. **Clear Action Button**: Text button `"Clear"` to reset form fields.

#### Primary Action Button (`Run AI Automation`)
- **Visual Design**: Full-width or prominent right-aligned button, Blue-600 background (`bg-blue-600`), white bold text, rounded corners (`rounded-lg`), subtle shadow.
- **States**:
  - *Default Enabled*: Active Blue-600, hover Blue-700, pointer cursor.
  - *Disabled (Empty Text)*: Slate-200 background, Slate-400 text, cursor not-allowed.
  - *Loading State*: Displaying animated CSS spinner pulse + `"Analysing..."` text label. Primary button is non-clickable while API request is in-flight.

---

### 2.5 Analysis Panel Component (`AnalysisPanel.tsx`)

#### Purpose
Render structured real-time AI classification metadata, context-aware reply draft, rationale explanation, and timestamped routing audit log.

#### Component Sub-Cards

#### 1. Classification Card (`ClassificationCard.tsx`)
Displays 6 structured metadata parameters returned by the edge API:
- **Intent Badge**: Formatted pill badge (e.g. `Refund Request`, `Product Inquiry`, `Complaint`, `Technical Support`).
- **Confidence Score Indicator**: Percentage badge (e.g. `94%`) with color-coded background (Green for >=90%, Amber for 70-89%).
- **Priority Level Badge**:
  - `Urgent`: Red-100 bg, Red-700 text, Red-500 indicator dot.
  - `High`: Amber-100 bg, Amber-700 text, Amber-500 indicator dot.
  - `Medium`: Blue-100 bg, Blue-700 text, Blue-500 indicator dot.
  - `Low`: Slate-100 bg, Slate-700 text, Slate-500 indicator dot.
- **Sentiment State Indicator**:
  - `Angry`: Red badge.
  - `Frustrated`: Amber badge.
  - `Neutral`: Blue badge.
  - `Positive`: Emerald badge.
- **Target Department**: Department assignment pill (`Sales`, `Customer Support`, `Technical Team`, `Management`, `Partnerships`).
- **Keyword Tags**: Array of inline tags (`bg-slate-100 text-slate-700 text-xs px-2 py-1 rounded`).

#### 2. Suggested Reply Card (`SuggestedReply.tsx`)
- **Header**: Title `"Suggested Reply Draft"` + action button `"Copy to Clipboard"`.
- **Draft Container**: Styled block quote container (`bg-slate-50 border border-slate-200 rounded-lg p-4 font-mono text-sm text-slate-800 whitespace-pre-line`).
- **Copy Button Behavior**:
  - Default: White button with clipboard SVG icon + `"Copy Draft"`.
  - On Click: Copies draft text to user clipboard via `navigator.clipboard.writeText()`.
  - Visual Feedback: Button transitions to Emerald-600 background with checkmark icon + `"Copied!"` text for exactly 2,000ms before returning to default state.

#### 3. Reasoning Rationale Display
- **Container**: Soft Amber/Blue notification card.
- **Content**: 1-2 sentence AI explanation detailing why the system assigned the given intent, priority, and department.

#### 4. Animated Audit Log Component (`AuditLog.tsx`)
- **Header**: Title `"Automation Execution Audit Log"` with live latency indicator (e.g. `⚡ 1.42s total execution`).
- **Timeline Structure**: Vertical timeline with bullet nodes:
  - `00:00` - Email payload received & validated
  - `00:12` - Intent & sentiment classified by AI model
  - `00:15` - Department routing assigned (`Customer Support`)
  - `00:18` - Contextual response draft generated
- **Animation**: Staggered typewriter / line-by-line fade-in effect when new results arrive.

---

### 2.6 Notification & Error Banner Components

#### 1. Rate Limit Warning Banner (`RateLimitBanner.tsx`)
- **Trigger**: Server returns HTTP 429 status code.
- **Visual Design**: Amber/Warning banner (`bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg`).
- **Content**:
  - Heading: `"Demo Request Limit Reached (20 / hour)"`
  - Body: `"You have reached the maximum hourly demo allowance for this IP address. To test custom email routing with your company's live mailbox, schedule a private session with our team."`
  - CTA Button: `"Schedule Full Enterprise Demo →"` (linking to `availlogic.com/contact`).

#### 2. System Error Toast
- **Trigger**: Network failure or HTTP 500 error.
- **Visual Design**: Red banner (`bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg`).
- **Content**: `"Unable to complete classification request. Please check your internet connection and try again."`

---

### 2.7 Bottom CTA Conversion Banner (`BottomCTA.tsx`)

#### Purpose
Serve as the primary conversion engine, capturing prospective enterprise leads who are impressed by the simulator.

#### Layout & Elements
- **Container**: Deep Slate-900 background (`bg-slate-900 text-white rounded-2xl p-8 shadow-xl mt-12 mb-8`).
- **Content**:
  - *Headline (`h2`)*: `"Want to automate your company's email workflows?"`
  - *Body Paragraph*: `"AvailLogic builds custom, enterprise-grade AI automation pipelines tailored to your existing software tools and business processes. Eliminate triage backlogs today."`
  - *Button Group*:
    - Primary CTA Button: `"Book a Free Consultation →"` (Amber-500 or Blue-600 accent, white text, hover glow, opens `availlogic.com/contact`).
    - Secondary CTA Button: `"Learn More About Our Practice →"` (Ghost border white, hover bg-white/10, opens `availlogic.com/services/business-automation`).

---

## 3. Comprehensive State Definitions Matrix

| State Name | Inbox Panel Condition | Analysis Panel Condition | Primary Action Button | Banner Visibility |
| :--- | :--- | :--- | :--- | :--- |
| **Initial / Empty** | 6 pre-loaded scenarios rendered; no email selected | Empty state placeholder card displayed ("Select an email...") | Enabled (defaults to Email 1 on first click) | None |
| **Scenario Selected** | Scenario #1 highlighted & body expanded | Displays previous result or placeholder | Enabled ("Run AI Automation") | None |
| **Custom Tab Empty** | Custom tab active; body textarea empty | Placeholder card displayed | Disabled (Opacity 50%, non-clickable) | None |
| **Custom Tab Filled** | Custom tab active; 450 chars entered | Placeholder card displayed | Enabled ("Run AI Automation") | None |
| **Loading / Analysing** | Selected email locked | Skeleton pulse loading overlay | Disabled ("Analysing..." + Spinner) | None |
| **Populated Results** | Selected email active | Cards populated with badges, draft, reasoning & audit log | Enabled ("Run AI Automation") | None |
| **Rate-Limited (429)**| Form interactive | Rate Limit Warning Card displayed | Disabled / Rate limited warning | Active Rate Limit Banner |
| **System Error (500)**| Form interactive | Preserves existing state | Re-enabled for retry | Active Error Toast |

---

## 4. Input Constraints & Form Validation Rules

```mermaid
classDiagram
    class ClassificationRequestPayload {
        +string emailContent (Required, 1-2000 chars)
        +string emailSubject (Optional, max 200 chars)
        +string emailFrom (Optional, max 100 chars)
    }

    class ValidationRules {
        +checkNotEmpty(emailContent)
        +checkMaxLength(emailContent, 2000)
        +checkSubjectLength(emailSubject, 200)
        +checkSenderLength(emailFrom, 100)
    }

    ClassificationRequestPayload --> ValidationRules : Validated By
```

### Validation Specifications
1. `emailContent`:
   - Must not be empty or whitespace only.
   - Max length: 2,000 characters.
   - Validation timing: On input change (real-time button state update).
2. `emailSubject`:
   - Optional string.
   - Max length: 200 characters.
3. `emailFrom`:
   - Optional string.
   - Max length: 100 characters.

---

## 5. Navigation & Target Destinations

- All external links point strictly to `availlogic.com` domain properties.
- All external links enforce `rel="noopener noreferrer"` and `target="_blank"`.
- No internal SPA routing dependencies (0 route overhead).
