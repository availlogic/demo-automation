# User Flows & Navigation Specifications
## AI Email Classification & Automation Routing Simulator (Workflow Simulator)

**Document Version**: 1.0  
**Target Subdomain**: `automation.availlogic.com`  
**Parent Brand**: AvailLogic (`availlogic.com`)  
**Associated Documents**: [PRD.md](file:///Users/victorxu/projects/demo-automation/docs/PRD.md), [Screen-Specs.md](file:///Users/victorxu/projects/demo-automation/docs/Screen-Specs.md), [Visual-Guidelines.md](file:///Users/victorxu/projects/demo-automation/docs/Visual-Guidelines.md), [UI-Layouts.md](file:///Users/victorxu/projects/demo-automation/docs/UI-Layouts.md)

---

## 1. Overview

### 1.1 Product Goals
The **Workflow Simulator** is an ungated, real-time interactive B2B demonstration platform designed to convert prospective enterprise buyers—specifically Operations Managers, Administrative Leads, and SME Business Owners—into qualified leads for AvailLogic’s custom automation consulting practice. 

The user flow is designed around immediate, low-friction proof-of-value: visitors experience live AI classification, priority assignment, department routing, empathetic reply drafting, and timestamped audit tracking in under 2 seconds without creating an account or submitting contact forms up front.

### 1.2 Primary Personas
- **Sarah Chen (Operations Manager)**: Evaluates triage accuracy, priority detection, and routing intelligence.
- **Mark Davis (Administrative Lead)**: Evaluates quality and tone of AI-generated email response drafts.
- **Elena Rostova (SME Business Owner)**: Evaluates practical business impact, speed, and overall feasibility before investing consulting budget.

### 1.3 Entry Points
- Direct URL entry (`https://automation.availlogic.com`).
- Inbound links from AvailLogic main site service pages (`availlogic.com/services/business-automation`).
- Organic search and social media / ad campaigns linking directly to the ungated simulator.

---

## 2. Global Navigation & Lifecycle Diagram

```mermaid
flowchart TD
    Start([Visitor Enters Site]) --> InitState[Render Initial State: Topbar, Intro, Pre-loaded Inbox, Empty Analysis Panel]
    
    InitState --> ModeChoice{Select Evaluation Mode}
    
    %% Mode A: Pre-loaded Scenario
    ModeChoice -->|Click Pre-loaded Scenario| SelectSample[Highlight Selected Email Card & Expand Body]
    SelectSample --> ClickRunSample[Click 'Run AI Automation']
    
    %% Mode B: Custom Email Workbench
    ModeChoice -->|Click 'Write Custom Email'| SwitchTab[Display Custom Email Textarea & Inputs]
    SwitchTab --> InputText[User Types / Pastes Email Content]
    InputText --> ValidateInput{Valid Payload? 1-2000 chars}
    ValidateInput -->|No / Empty| DisableBtn[Keep 'Run AI Automation' Disabled]
    ValidateInput -->|Yes| ClickRunCustom[Click 'Run AI Automation']
    
    %% Execution
    ClickRunSample --> TriggerAPI[Set Loading State: Spinner & 'Analysing...']
    ClickRunCustom --> TriggerAPI
    
    TriggerAPI --> APICheck{Edge API Response / HTTP Status}
    
    %% Success Flow
    APICheck -->|200 OK| RenderResults[Animate Analysis Panel]
    RenderResults --> ViewClass[Render Classification Badges: Intent, Priority, Sentiment, Dept, Tags]
    RenderResults --> ViewReply[Render Suggested Reply Card & Copy Button]
    RenderResults --> ViewReason[Render Reasoning Rationale]
    RenderResults --> ViewAudit[Animate Timestamped Audit Log Steps]
    
    ViewReply --> CopyAction{User Clicks 'Copy to Clipboard'}
    CopyAction --> ToastCopy[Show 'Copied!' Visual Confirmation for 2s]
    
    %% Error Flows
    APICheck -->|429 Rate Limit| RenderRateLimit[Display Rate Limit Warning Banner & Pause Submissions]
    APICheck -->|500 / Network Error| RenderErrorToast[Display System Error Notification & Enable Retry]
    
    %% Conversion Actions
    RenderResults --> CTAAction{User Selects Lead Action}
    RenderRateLimit --> CTAAction
    CTAAction -->|Click 'Book Free Consultation'| RedirConsult[Open availlogic.com Contact / Calendly in New Tab]
    CTAAction -->|Click 'Learn More'| RedirServices[Open availlogic.com Business Automation Page]
    CTAAction -->|Click Topbar Logo| RedirHome[Open availlogic.com Homepage]
```

---

## 3. Detailed User Journeys

### 3.1 Journey 1: Exploring Pre-Loaded Scenarios (Primary Flow)

#### Objective
Evaluate AI email processing capabilities using curated, zero-effort real-world customer email scenarios.

#### Workflow Steps
1. **Starting Point**: Visitor loads `automation.availlogic.com`.
2. **Trigger**: Visitor reviews the Inbox list containing 6 pre-loaded scenarios:
   - *Email 1*: Refund Request (High Priority, Frustrated Sentiment)
   - *Email 2*: Product Inquiry (Low Priority, Neutral Sentiment)
   - *Email 3*: Complaint (Urgent Priority, Angry Sentiment)
   - *Email 4*: Partnership Inquiry (Medium Priority, Positive Sentiment)
   - *Email 5*: Order Status (Low Priority, Neutral Sentiment)
   - *Email 6*: Technical Support (Medium Priority, Frustrated Sentiment)
3. **Selection**: Visitor clicks **Email 1 ("Refund Request - Broken product ASAP")**.
4. **Visual State**:
   - The selected email item transitions to an active state (blue ring highlight, left indicator bar turns active blue).
   - Full email details (Sender: `sarah.chen@example.com`, Subject, and Body text) expand into the main preview card.
5. **Execution Action**: Visitor clicks the primary button **"Run AI Automation"**.
6. **Loading State**:
   - Primary button disables and transitions to loading text `"Analysing..."` with a pulsating spinner icon.
   - Analysis Panel shows subtle skeleton pulse effect.
7. **Response & Rendering**:
   - API returns structured JSON payload within 1.5 seconds.
   - **Classification Card** fades in with metadata badges:
     - Intent: `Refund Request` (Confidence: `94%`)
     - Priority: `High` (Amber badge)
     - Sentiment: `Frustrated` (Amber indicator)
     - Department: `Customer Support`
     - Keyword Tags: `[refund]`, `[defective]`, `[urgent]`
   - **Suggested Reply Card** populates with context-aware, empathetic response draft.
   - **Reasoning Display** populates 1–2 sentence AI rationale.
   - **Audit Log** animates sequential execution steps:
     - `00:00 - Email payload received & validated`
     - `00:12 - Intent & sentiment classified`
     - `00:15 - Department routing assigned (Customer Support)`
     - `00:18 - Suggested reply draft generated`
8. **Draft Interaction**: Visitor clicks **"Copy to Clipboard"**. Button transforms to green state displaying `"Copied!"` with a checkmark for 2.0 seconds before resetting.
9. **Conversion Action**: Visitor clicks bottom banner CTA **"Book a Free Consultation →"** to schedule an automation discovery session.

#### Decision Points & Branching Logic
- *Can visitor switch to another pre-loaded email at any time?* Yes. Clicking any other email card clears previous analysis and updates preview text.
- *Does re-clicking "Run AI Automation" trigger a fresh edge API execution?* Yes, subject to client-side rate limits.

---

### 3.2 Journey 2: Testing Custom Email Workbench

#### Objective
Verify that the AI model correctly classifies, routes, and drafts responses for the user's specific enterprise customer inquiries (including multi-lingual text).

#### Workflow Steps
1. **Starting Point**: Visitor views the Email Inbox panel.
2. **Trigger**: Visitor clicks the **"Write Custom Email"** tab toggle.
3. **Interface Transition**: Pre-loaded scenario list slides out, revealing the Custom Email Workbench form:
   - *Sender Input* (Optional, max 100 chars, default placeholder: `customer@company.com`)
   - *Subject Line Input* (Optional, max 200 chars, default placeholder: `Enter email subject...`)
   - *Email Body Textarea* (Required, max 2000 chars, placeholder: `Paste or type a real customer inquiry here...`)
   - *Character Counter Indicator*: Live tracking (`0 / 2000`).
4. **Input Validation**:
   - Visitor pastes email text (e.g. 450 characters). Counter updates to `450 / 2000`.
   - As long as body character count is between 1 and 2000, "Run AI Automation" button is enabled.
   - If body text is empty or exceeds 2000 characters, button remains disabled with warning helper text.
5. **Execution Action**: Visitor clicks **"Run AI Automation"**.
6. **Processing**: Request payload `{ emailContent, emailSubject, emailFrom }` sent to `/api/classify`.
7. **Success Outcome**: Custom classification badges, custom draft response, and custom audit log steps animate in the Analysis Panel.

#### Cancellation & Recovery Paths
- **Reset to Pre-loaded**: Visitor clicks "Sample Emails" tab toggle at any time to return to pre-loaded library without losing entered custom draft.
- **Clear Form**: Visitor clicks "Clear Text" button to wipe custom input fields.

---

### 3.3 Journey 3: Error & Rate Limit Recovery Flow

#### Objective
Inform visitors gracefully when demo limits or network errors occur, preventing abuse while driving enterprise conversion.

#### Workflow Steps (Rate Limit Breach)
1. **Trigger**: Visitor submits their 21st classification request within a 60-minute window from the same IP address.
2. **Edge API Response**: Serverless function returns HTTP 429 Too Many Requests.
3. **UI State Transition**:
   - Analysis Panel renders the **Rate Limit Notification Banner** (Amber/Warning scheme):
     - Title: `"Demo Request Limit Reached"`
     - Message: `"You've executed 20 automated email classifications this hour. To test high-volume enterprise routing or connect to your own mailbox, schedule a live demonstration with our team."`
   - Primary "Run AI Automation" button disables for 15 minutes or until IP window resets.
   - Prominent CTA button rendered inside banner: **"Schedule Full Enterprise Demo →"**.
4. **User Recovery**: Visitor clicks the banner CTA, navigating to `availlogic.com/contact`.

#### Workflow Steps (System / Network Exception)
1. **Trigger**: Upstream Anthropic API timeout or temporary Cloudflare network issue occurs.
2. **Edge API Response**: Serverless function returns HTTP 500 or network fetch fails.
3. **UI State Transition**:
   - System displays a Toast/Banner error message: `"Unable to process email request. Please verify connection and try again."`
   - "Run AI Automation" button re-enables immediately for retry.
   - User input text and selections are preserved intact.

---

### 3.4 Journey 4: Lead Conversion & External Navigation Flow

#### Objective
Transition highly engaged prospective buyers from the simulator to AvailLogic’s consultation booking page and main website.

#### Entry Points & Destinations

| Touchpoint | Element | Location | Destination URL | Target Window |
| :--- | :--- | :--- | :--- | :--- |
| **Topbar Logo** | AvailLogic Brand Mark | Topbar (Left) | `https://availlogic.com` | New Tab (`_blank`) |
| **Topbar Navigation** | `availlogic.com →` Link | Topbar (Right) | `https://availlogic.com` | New Tab (`_blank`) |
| **Bottom CTA Primary** | `"Book a Free Consultation →"` Button | Bottom CTA Banner | `https://availlogic.com/contact` | New Tab (`_blank`) |
| **Bottom CTA Secondary**| `"Learn More →"` Button | Bottom CTA Banner | `https://availlogic.com/services/business-automation` | New Tab (`_blank`) |
| **Rate Limit Banner** | `"Schedule Full Demo →"` Button | Rate Limit Banner | `https://availlogic.com/contact` | New Tab (`_blank`) |

---

## 4. Navigation Rules & Screen Transitions

### 4.1 Tab & Workbench Transitions
- Switching between **"Sample Emails"** and **"Write Custom Email"** is instantaneous via client-side state (`activeTab: 'sample' | 'custom'`).
- Active selection state is highlighted using CSS transitions (`transition: all 0.2s ease-in-out`).

### 4.2 Analysis Panel Transitions
- **Initial State**: Renders empty state card: *"Select an email and click 'Run AI Automation' to evaluate real-time AI triage."*
- **Loading State**: Smooth pulse animation over empty skeleton cards (`animate-pulse`).
- **Populated State**: Staggered fade-in animation:
  1. Classification Card (0ms delay)
  2. Suggested Reply Card (150ms delay)
  3. Audit Log Card (300ms delay, typewriter effect for timestamp steps).

---

## 5. Summary Matrix of Flow Scenarios

```mermaid
stateDiagram-v2
    [*] --> Idle: User Opens Page
    
    state Idle {
        [*] --> SelectScenario
        [*] --> SelectCustomTab
    }

    SelectScenario --> ReadyToRun: Scenario Selected
    SelectCustomTab --> InputtingCustom: Tab Activated
    InputtingCustom --> ReadyToRun: Valid Text (1-2000 chars)
    
    ReadyToRun --> Executing: Click 'Run AI Automation'
    
    state Executing {
        [*] --> CallingAPI: POST /api/classify
        CallingAPI --> RenderingResults: HTTP 200 OK
        CallingAPI --> LimitReached: HTTP 429 Rate Limit
        CallingAPI --> ErrorOccurred: HTTP 500 / Network Error
    }
    
    RenderingResults --> Idle: Review Results / Select Next Scenario
    LimitReached --> ExternalConversion: Click 'Schedule Full Demo'
    ErrorOccurred --> ReadyToRun: Retry Request
    ExternalConversion --> [*]
```
