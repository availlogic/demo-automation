# UI Layouts & Wireframe Specifications
## AI Email Classification & Automation Routing Simulator (Workflow Simulator)

**Document Version**: 1.0  
**Target Subdomain**: `automation.availlogic.com`  
**Parent Brand**: AvailLogic (`availlogic.com`)  
**Associated Documents**: [PRD.md](file:///Users/victorxu/projects/demo-automation/docs/PRD.md), [User-Flows.md](file:///Users/victorxu/projects/demo-automation/docs/User-Flows.md), [Screen-Specs.md](file:///Users/victorxu/projects/demo-automation/docs/Screen-Specs.md), [Visual-Guidelines.md](file:///Users/victorxu/projects/demo-automation/docs/Visual-Guidelines.md)

---

## 1. Page Structure & Component Hierarchy

The **Workflow Simulator** is organized into a single max-width container (`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`) with a fixed Topbar, a Hero/Intro banner, a two-column interactive workbench, and a bottom conversion banner.

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ 1. TOPBAR NAVIGATION (Sticky Top, 56px height)                              │
│    - Brand Logo  |  Product Title  |  availlogic.com → External Link         │
├─────────────────────────────────────────────────────────────────────────────┤
│ 2. INTRO BANNER (Hero Region)                                               │
│    - Title + Value Proposition Subtitle + 'Live Demo' Status Pill           │
├─────────────────────────────────────────────────────────────────────────────┤
│ 3. PRIMARY WORKBENCH CONTAINER (Grid Layout)                                │
│    ┌───────────────────────────────────┬──────────────────────────────────┐ │
│    │ LEFT COLUMN: INBOX & WORKBENCH    │ RIGHT COLUMN: ANALYSIS PANEL     │ │
│    │ - Tab Switcher (Sample / Custom)  │ - Classification Card            │ │
│    │ - 6 Scenario Cards / Custom Form  │ - Suggested Reply Draft Card     │ │
│    │ - Email Preview Card              │ - Rationale Explanation Card     │ │
│    │ - 'Run AI Automation' Primary Btn │ - Animated Audit Log Card        │ │
│    └───────────────────────────────────┴──────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────────────────────┤
│ 4. BOTTOM CTA CONVERSION BANNER (Footer Region)                             │
│    - Headline + Pitch + 'Book Free Consultation' & 'Learn More' Buttons     │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Responsive Layout Breakpoints

Layout adaptivity is governed by three primary media breakpoints:

```mermaid
graph TD
    Device[Viewport Width] --> Desktop{>= 1024px}
    Device --> Tablet{768px - 1023px}
    Device --> Mobile{< 768px}

    Desktop --> |2-Column Grid| DLayout[Left: Inbox 5 Cols / Right: Analysis Panel 7 Cols]
    Tablet --> |Adjusted 2-Col| TLayout[Left: Inbox 5 Cols / Right: Analysis Panel 7 Cols - Compact Padding]
    Mobile --> |Single Column| MLayout[Vertical Stack: Topbar -> Intro -> Inbox -> Analysis Panel -> Bottom CTA]
```

---

## 3. Desktop Wireframe (Viewport >= 1024px)

### 3.1 Structural Blueprint & ASCII Diagram

```
┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
│  [AvailLogic Logo]                       Workflow Simulator              availlogic.com →       │
├──────────────────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                                  │
│  ┌─ INTRO BANNER ──────────────────────────────────────────────────────────────────────────────┐ │
│  │  LIVE DEMO                                                                                  │ │
│  │  AI Email Classification & Automation Routing Simulator                                     │ │
│  │  Experience how LLMs evaluate, classify, route, and draft replies for incoming inquiries.   │ │
│  └─────────────────────────────────────────────────────────────────────────────────────────────┘ │
│                                                                                                  │
│  ┌─ INBOX & WORKBENCH (5 Cols) ───────────────────┐ ┌─ ANALYSIS PANEL (7 Cols) ────────────────┐ │
│  │ ┌─ TAB TOGGLE ───────────────────────────────┐ │ │ ┌─ CLASSIFICATION RESULT ───────────────┐ │ │
│  │ │ [ Sample Scenarios (6) ] [ Write Custom ] │ │ │ │ Intent: Refund Request     (94%)        │ │ │
│  │ └────────────────────────────────────────────┘ │ │ │ Priority: [HIGH]   Sentiment: Frustrated│ │ │
│  │                                                │ │ │ Department: Customer Support            │ │ │
│  │ ┌─ SCENARIO LIST ────────────────────────────┐ │ │ │ Tags: [refund] [defective] [urgent]     │ │ │
│  │ │ 1. Refund Request - Broken product ASAP    │ │ │ └─────────────────────────────────────────┘ │ │
│  │ │ 2. Question about UltraScreen 27" monitor  │ │ │                                           │ │
│  │ │ 3. THIRD time contacting about wrong delivery│ │ ┌─ SUGGESTED REPLY DRAFT ─────────────────┐ │ │
│  │ │ 4. Potential distribution partnership      │ │ │ │ Dear Sarah,                              │ │ │
│  │ │ 5. Where is my order?                      │ │ │ │ Thank you for reaching out...            │ │ │
│  │ │ 6. SmartHome Hub won't connect to WiFi     │ │ │ │                                          │ │ │
│  │ └────────────────────────────────────────────┘ │ │ │                              [Copy Draft]│ │ │
│  │                                                │ │ └─────────────────────────────────────────┘ │ │
│  │ ┌─ SELECTED EMAIL PREVIEW ───────────────────┐ │ │                                           │ │
│  │ │ From: sarah.chen@example.com               │ │ │ ┌─ AI ROUTING REASONING ──────────────────┐ │ │
│  │ │ Subject: Broken product - need refund ASAP │ │ │ │ The email requests an urgent refund due   │ │ │
│  │ │ Body: I ordered a wireless keyboard...     │ │ │ │ to defective hardware.                    │ │ │
│  │ └────────────────────────────────────────────┘ │ │ └─────────────────────────────────────────┘ │ │
│  │                                                │ │                                           │ │
│  │ [ ▶ Run AI Automation                        ] │ │ ┌─ AUTOMATION AUDIT LOG ──────────────────┐ │ │
│  │                                                │ │ │ 00:00 - Email received & validated        │ │ │
│  │                                                │ │ │ 00:12 - Intent & sentiment classified     │ │ │
│  │                                                │ │ │ 00:15 - Department routing assigned       │ │ │
│  │                                                │ │ │ 00:18 - Response draft generated          │ │ │
│  │                                                │ │ └─────────────────────────────────────────┘ │ │
│  └────────────────────────────────────────────────┘ └───────────────────────────────────────────┘ │
│                                                                                                  │
│  ┌─ BOTTOM CTA BANNER ─────────────────────────────────────────────────────────────────────────┐ │
│  │  Want to automate your email workflows?                                                      │ │
│  │  We build custom AI automation pipelines tailored to your existing software tools.           │ │
│  │  [ Book a Free Consultation → ]    [ Learn More About Our Practice → ]                        │ │
│  └─────────────────────────────────────────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 4. Mobile Wireframe (Viewport < 768px)

### 4.1 Single Column Stack Blueprint

```
┌───────────────────────────────────────────┐
│ [Logo] Workflow Simulator [availlogic.com]│
├───────────────────────────────────────────┤
│                                           │
│ ┌─ INTRO BANNER ────────────────────────┐ │
│ │ AI Email Classification Simulator     │ │
│ └───────────────────────────────────────┘ │
│                                           │
│ ┌─ INBOX WORKBENCH ─────────────────────┐ │
│ │ [ Sample Scenarios ] [ Custom Email ] │ │
│ │                                       │ │
│ │ ┌─ SCENARIO LIST ───────────────────┐ │ │
│ │ │ 1. Refund Request (Selected)      │ │ │
│ │ │ 2. Product Inquiry                │ │ │
│ │ │ 3. Complaint                      │ │ │
│ │ └───────────────────────────────────┘ │ │
│ │                                       │ │
│ │ ┌─ PREVIEW ─────────────────────────┐ │ │
│ │ │ From: sarah.chen@example.com      │ │ │
│ │ │ Subj: Broken product...           │ │ │
│ │ └───────────────────────────────────┘ │ │
│ │                                       │ │
│ │ [ ▶ Run AI Automation               ] │ │
│ └───────────────────────────────────────┘ │
│                                           │
│ ┌─ ANALYSIS PANEL ──────────────────────┐ │
│ │ Classification Results                │ │
│ │ Intent: Refund Request                │ │
│ │ Priority: [HIGH]  Dept: Support       │ │
│ │                                       │ │
│ │ Suggested Reply Draft                 │ │
│ │ Dear Sarah, Thank you for...          │ │
│ │ [ Copy Draft ]                        │ │
│ │                                       │ │
│ │ Audit Log                             │ │
│ │ 00:00 Payload received                │ │
│ │ 00:12 AI Classified                   │ │
│ └───────────────────────────────────────┘ │
│                                           │
│ ┌─ BOTTOM CTA ──────────────────────────┐ │
│ │ Want to automate your email workflows?│ │
│ │ [ Book Free Consultation → ]          │ │
│ └───────────────────────────────────────┘ │
└───────────────────────────────────────────┘
```

---

## 5. Region Structural Tables

### 5.1 Region Grid Parameters

| Region Name | Desktop Grid Width | Tablet Grid Width | Mobile Width | Vertical Order (Mobile) |
| :--- | :--- | :--- | :--- | :--- |
| **Topbar** | 100% (Sticky) | 100% (Sticky) | 100% (Sticky) | 1 |
| **Intro Banner** | 100% | 100% | 100% | 2 |
| **Inbox & Workbench**| 5 / 12 Cols (41.6%) | 5 / 12 Cols | 100% | 3 |
| **Analysis Panel** | 7 / 12 Cols (58.3%) | 7 / 12 Cols | 100% | 4 |
| **Bottom CTA** | 100% | 100% | 100% | 5 |

---

## 6. Region Placement & Component Mapping

```mermaid
classDiagram
    class PageLayout {
        +Topbar topbar
        +IntroBanner hero
        +WorkbenchGrid mainGrid
        +BottomCTA footer
    }

    class WorkbenchGrid {
        +EmailInbox leftColumn
        +AnalysisPanel rightColumn
    }

    class EmailInbox {
        +TabToggle switch
        +ScenarioList sampleList
        +CustomForm customWorkbench
        +EmailPreview previewCard
        +PrimaryButton runButton
    }

    class AnalysisPanel {
        +ClassificationCard classCard
        +SuggestedReply replyCard
        +ReasoningCard reasonCard
        +AuditLog logCard
    }

    PageLayout *-- WorkbenchGrid
    WorkbenchGrid *-- EmailInbox
    WorkbenchGrid *-- AnalysisPanel
```

---

## 7. Consistency Matrix Verification

- Every screen state specified in [User-Flows.md](file:///Users/victorxu/projects/demo-automation/docs/User-Flows.md) is represented in the structural wireframes of [UI-Layouts.md](file:///Users/victorxu/projects/demo-automation/docs/UI-Layouts.md).
- Component naming, metadata badges, and state labels strictly align across [Screen-Specs.md](file:///Users/victorxu/projects/demo-automation/docs/Screen-Specs.md) and [Visual-Guidelines.md](file:///Users/victorxu/projects/demo-automation/docs/Visual-Guidelines.md).
