# Visual Guidelines & Design System
## AI Email Classification & Automation Routing Simulator (Workflow Simulator)

**Document Version**: 1.0  
**Target Subdomain**: `automation.availlogic.com`  
**Parent Brand**: AvailLogic (`availlogic.com`)  
**Associated Documents**: [PRD.md](file:///Users/victorxu/projects/demo-automation/docs/PRD.md), [User-Flows.md](file:///Users/victorxu/projects/demo-automation/docs/User-Flows.md), [Screen-Specs.md](file:///Users/victorxu/projects/demo-automation/docs/Screen-Specs.md), [UI-Layouts.md](file:///Users/victorxu/projects/demo-automation/docs/UI-Layouts.md)

---

## 1. Design Philosophy & Visual Tone

The visual design system for the **Workflow Simulator** reflects AvailLogic's core brand identity: sophisticated, trustworthy, fast, and pragmatic. Designed specifically for enterprise B2B decision-makers (Operations Managers, Administrative Leads, SME Founders), the UI avoids hyper-saturated consumer aesthetics in favor of a clean, productivity-focused SaaS aesthetic inspired by modern email and operational platforms.

### Core Principles
1. **Clarity Over Complexity**: Data visualization and metadata badges prioritize instant legibility.
2. **Speed & Responsiveness**: Micro-animations (subtle pulses, typewriter audit lines, 2s copy confirmation) reinforce real-time LLM execution.
3. **Fixed Light Mode Architecture**: Pristine Slate-50 canvas with crisp White surface cards and high-contrast Slate-900 typography.
4. **Accessible Semantics**: Color is used strictly alongside text labels and icons to convey priority and sentiment, ensuring WCAG 2.1 AA compliance.

---

## 2. Colour System

### 2.1 Color Palette Table

| Role | Name | Hex Code | Tailwind Equivalent | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Canvas Background** | Slate 50 | `#F8FAFC` | `bg-slate-50` | Page body background canvas |
| **Surface Cards** | White | `#FFFFFF` | `bg-white` | Workbench containers, cards, topbar |
| **Primary Accent** | Blue 600 | `#2563EB` | `bg-blue-600` | Primary buttons, active rings, active tabs |
| **Primary Hover** | Blue 700 | `#1D4ED8` | `bg-blue-700` | Button hover state |
| **Primary Soft Tint**| Blue 50 | `#EFF6FF` | `bg-blue-50` | Active card backgrounds, selected items |
| **Border Neutral** | Slate 200 | `#E2E8F0` | `border-slate-200` | Card borders, dividers, inputs |
| **Border Subdued** | Slate 300 | `#CBD5E1` | `border-slate-300` | Input hover state border |
| **Text Primary** | Slate 900 | `#0F172A` | `text-slate-900` | Main headings, key values |
| **Text Secondary** | Slate 700 | `#334155` | `text-slate-700` | Body copy, email contents |
| **Text Muted** | Slate 500 | `#64748B` | `text-slate-500` | Timestamps, character counter, labels |

---

### 2.2 Semantic Status Colors

Semantic colors provide instant visual categorisation for email priority levels and sentiment states:

```
┌────────────────────────────────────────────────────────────────────────┐
│  SEMANTIC PALETTE                                                      │
├─────────────┬─────────────┬─────────────┬──────────────────────────────┤
│ Urgent /    │ Red 500     │ `#EF4444`   │ Red-100 bg (`#FEE2E2`),      │
│ Angry       │             │             │ Red-800 text (`#991B1B`)      │
├─────────────┼─────────────┼─────────────┼──────────────────────────────┤
│ High /      │ Amber 500   │ `#F59E0B`   │ Amber-100 bg (`#FEF3C7`),    │
│ Frustrated  │             │             │ Amber-800 text (`#92400E`)    │
├─────────────┼─────────────┼─────────────┼──────────────────────────────┤
│ Medium /    │ Blue 500    │ `#3B82F6`   │ Blue-100 bg (`#DBEAFE`),     │
│ Neutral     │             │             │ Blue-800 text (`#1E40AF`)     │
├─────────────┼─────────────┼─────────────┼──────────────────────────────┤
│ Low /       │ Emerald 500 │ `#10B981`   │ Emerald-100 bg (`#D1FAE5`),  │
│ Positive    │             │             │ Emerald-800 text (`#065F46`) │
└─────────────┴─────────────┴─────────────┴──────────────────────────────┘
```

---

### 2.3 Contrast & Accessibility Standards
- All body text (`Slate-700` on `#FFFFFF` or `#F8FAFC`) achieves a **contrast ratio > 7.1:1** (exceeds WCAG AAA standard).
- Primary buttons (`#FFFFFF` text on `#2563EB` Blue-600) achieve a **contrast ratio of 4.6:1** (exceeds WCAG AA standard).
- All interactive controls feature explicit keyboard focus outlines (`ring-2 ring-blue-600 ring-offset-2`).

---

## 3. Typography & Scale

The typography stack utilizes the **Inter** font family with system fallback stack for optimal rendering across Windows, macOS, iOS, and Android.

### 3.1 Font Family
```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
```

### 3.2 Type Scale

| Element | Font Size | Line Height | Weight | Tailwind Classes |
| :--- | :--- | :--- | :--- | :--- |
| **Page Title (`h1`)** | 24px (1.5rem) | 32px | Bold (700) | `text-2xl font-bold text-slate-900` |
| **Section Heading (`h2`)**| 18px (1.125rem) | 24px | SemiBold (600) | `text-lg font-semibold text-slate-900` |
| **Card Subtitle (`h3`)** | 16px (1.0rem) | 22px | SemiBold (600) | `text-base font-semibold text-slate-900` |
| **Body Standard** | 14px (0.875rem)| 20px | Regular (400) | `text-sm text-slate-700 leading-normal` |
| **Body Medium** | 14px (0.875rem)| 20px | Medium (500) | `text-sm font-medium text-slate-800` |
| **Code / Draft / Log** | 13px (0.8125rem)| 18px | Monospace (400)| `font-mono text-xs text-slate-800` |
| **Captions / Meta** | 12px (0.75rem) | 16px | Regular (400) | `text-xs text-slate-500` |

---

## 4. Spacing, Elevation & Geometry

### 4.1 Base Grid (4px / 8px Scale)
Layout spacing follows strict 4px/8px multiples:
- `p-1` (4px), `p-2` (8px), `p-3` (12px), `p-4` (16px), `p-6` (24px), `p-8` (32px).

### 4.2 Border Radii System
- **Pill Badges**: `rounded-full` (9999px)
- **Buttons & Inputs**: `rounded-lg` (8px / 0.5rem)
- **Cards & Containers**: `rounded-xl` (12px / 0.75rem)
- **Bottom CTA Banner**: `rounded-2xl` (16px / 1.0rem)

### 4.3 Elevation & Shadows
- **Card Default**: `shadow-sm` (`box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);`)
- **Card Hover / Active**: `shadow-md` (`box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);`)
- **CTA Banner**: `shadow-xl` (`box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1);`)

---

## 5. Standardised Component Library

### 5.1 Buttons

```
┌─────────────────────────────────────────────────────────┐
│ PRIMARY BUTTON                                          │
│ ┌─────────────────────────────────────────────────────┐ │
│ │  ▶  Run AI Automation                               │ │
│ └─────────────────────────────────────────────────────┘ │
│ Style: bg-blue-600 hover:bg-blue-700 text-white font-medium
│        rounded-lg px-4 py-2.5 shadow-sm transition-all  │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│ SECONDARY / COPY BUTTON                                 │
│ ┌─────────────────────────────────────────────────────┐ │
│ │  📋 Copy Draft                                      │ │
│ └─────────────────────────────────────────────────────┘ │
│ Style: bg-white border border-slate-300 text-slate-700  │
│        hover:bg-slate-50 rounded-lg px-3 py-1.5        │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│ COPIED SUCCESS BUTTON                                   │
│ ┌─────────────────────────────────────────────────────┐ │
│ │  ✓ Copied!                                          │ │
│ └─────────────────────────────────────────────────────┘ │
│ Style: bg-emerald-600 text-white rounded-lg px-3 py-1.5│
└─────────────────────────────────────────────────────────┘
```

---

### 5.2 Badges & Indicator Pills

```html
<!-- Intent Badge -->
<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
  Refund Request
</span>

<!-- High Priority Badge -->
<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">
  <span class="w-1.5 h-1.5 mr-1.5 rounded-full bg-amber-500"></span> High Priority
</span>

<!-- Urgent Priority Badge -->
<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-red-100 text-red-800">
  <span class="w-1.5 h-1.5 mr-1.5 rounded-full bg-red-500 animate-pulse"></span> Urgent
</span>
```

---

### 5.3 Micro-Animations & Motion Design

1. **Button Processing Spinner**:
   - Rotates continuously (`animate-spin`) with a 1.2s linear cycle.
2. **Analysis Results Fade-In**:
   - Smooth entrance opacity transition (`transition-opacity duration-300 ease-in`).
3. **Audit Log Typewriter Step Animation**:
   - Each audit log step appears with a staggered 100ms entry delay.
4. **Copy Feedback Transition**:
   - Instant transition to Emerald-600 background, hold for 2000ms, then ease back to secondary state.

---

## 6. Accessibility & Keyboard Specifications

- **Keyboard Focus Visual**: High-visibility double ring outline (`ring-2 ring-blue-600 ring-offset-2`).
- **Tab Navigation Traversal Order**:
  1. Topbar links (`AvailLogic Logo` -> `availlogic.com →`)
  2. Tab toggle switch (`Sample Scenarios` <-> `Write Custom Email`)
  3. Pre-loaded Scenario items (Cards 1 through 6)
  4. Custom form fields (`From` -> `Subject` -> `Body`)
  5. Primary Action Button (`Run AI Automation`)
  6. Suggested Reply Action (`Copy Draft`)
  7. Bottom CTA Buttons (`Book Consultation` -> `Learn More`)
- **Screen Readers**: Form fields labeled with implicit or explicit `<label>` tags; live regions marked with `aria-live="polite"`.
