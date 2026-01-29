---
name: Beagle AI Landing Page Build
overview: Build a complete Next.js 14 landing page for Beagle AI Solutions with interactive AI maturity assessment, chatbot, and full backend integrations. The site will feature 14 content sections, lead capture, and automated workflows via n8n.
todos: []
---

# Beagle AI Solutions Landing Page - Implementation Plan

## Architecture Overview

The landing page will be built as a Next.js 14 App Router application with:

- **Frontend**: Next.js 14, Tailwind CSS, shadcn/ui, Framer Motion
- **Backend**: Supabase (database/auth), n8n workflows (automation)
- **Integrations**: Calendly, Resend (email), Discord (notifications)
- **Assessment**: Client-side scoring with server-side PDF generation
- **Chatbot**: React widget with n8n webhook integration

## Project Structure

```
beagle_website/
├── app/
│   ├── layout.tsx                 # Root layout with fonts, providers
│   ├── page.tsx                   # Main landing page
│   ├── api/
│   │   ├── assessment/route.ts    # Assessment submission handler
│   │   ├── chatbot/route.ts       # Chatbot webhook proxy
│   │   └── pdf/route.ts           # PDF generation endpoint
│   └── globals.css                # Tailwind + design system
├── components/
│   ├── ui/                        # shadcn/ui components
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── Overview.tsx
│   │   ├── PainSolutions.tsx
│   │   ├── ServiceAsSoftware.tsx
│   │   ├── Services.tsx
│   │   ├── EvolvableProducts.tsx
│   │   ├── Differentiators.tsx
│   │   ├── Assessment.tsx         # Interactive assessment component
│   │   ├── HowItWorks.tsx
│   │   ├── Results.tsx
│   │   ├── FAQ.tsx
│   │   ├── FinalCTA.tsx
│   │   └── Footer.tsx
│   ├── Assessment/
│   │   ├── AssessmentFlow.tsx     # Multi-step form wrapper
│   │   ├── QuestionCard.tsx       # Individual question component
│   │   ├── ResultsDisplay.tsx     # Results page with charts
│   │   └── scoring.ts             # Scoring logic utilities
│   ├── Chatbot/
│   │   ├── BeagleBotWidget.tsx    # Main chatbot component
│   │   ├── ChatMessage.tsx        # Message bubble component
│   │   ├── ChatInput.tsx          # Input with quick replies
│   │   └── conversation.ts        # Conversation state/logic
│   └── layout/
│       ├── Header.tsx             # Navigation header
│       └── Navigation.tsx
├── lib/
│   ├── supabase/
│   │   ├── client.ts              # Supabase client
│   │   └── types.ts               # Database types
│   ├── utils.ts                   # Utility functions
│   └── constants.ts               # Assessment config, FAQs, etc.
├── public/
│   ├── images/                    # Brand assets (logo, etc.)
│   └── llms.txt                   # LLM crawler file
├── supabase/
│   └── migrations/                # Database schema
└── n8n/
    └── workflows/                  # n8n workflow exports
```

## Implementation Phases

### Phase 1: Project Foundation (Days 1-2)

**1.1 Initialize Next.js Project**

- Create Next.js 14 app with TypeScript and App Router
- Configure `next.config.js` for image optimization and environment variables
- Set up `tailwind.config.ts` with design system colors and typography
- Install dependencies: `tailwindcss`, `shadcn/ui`, `framer-motion`, `lucide-react`, `react-hook-form`, `zod`, `@supabase/supabase-js`, `recharts` (for charts)

**1.2 Design System Implementation**

- Create `app/globals.css` with CSS variables for brand colors
- Configure Tailwind theme in `tailwind.config.ts`:
  - Primary colors (brand-blue variants)
  - Neutral grays
  - Semantic colors (success, warning, error)
  - Typography scale (Space Grotesk for headings, Inter for body)
- Set up shadcn/ui components: Button, Card, Accordion, Input, Textarea, Select

**1.3 Base Layout Components**

- Create `components/layout/Header.tsx` with navigation
- Create `components/layout/Navigation.tsx` with mobile menu
- Implement `app/layout.tsx` with font loading (Inter, Space Grotesk) and metadata

**Files to create:**

- `package.json` with all dependencies
- `tailwind.config.ts` with design system
- `components.json` for shadcn/ui
- `app/globals.css` with CSS variables
- `app/layout.tsx` root layout
- `components/layout/Header.tsx`
- `components/layout/Navigation.tsx`

### Phase 2: Content Sections (Days 3-7)

**2.1 Hero Section** (`components/sections/Hero.tsx`)

- Dark background hero with headline, subheadline, CTAs
- Two headline options (ROI-focused and transformation-focused) - implement ROI version first
- Value props list with checkmarks
- Smooth scroll to assessment on primary CTA click
- Framer Motion fade-in animations

**2.2 Overview Paragraph** (`components/sections/Overview.tsx`)

- Simple centered text section with brand name emphasis

**2.3 Pain Points & Solutions** (`components/sections/PainSolutions.tsx`)

- 2-column grid layout (pain → solution)
- 5 pain/solution pairs from spec
- Metric badges for each solution
- Responsive: stacks on mobile

**2.4 Service-as-a-Software** (`components/sections/ServiceAsSoftware.tsx`)

- Comparison table: Traditional Consulting vs Traditional Software vs Beagle SaaS
- Three-column grid with highlighted middle column
- Quote section at bottom

**2.5 Services Grid** (`components/sections/Services.tsx`)

- 6 service cards with icons (Lucide React)
- Each card: icon, title, description, outcome, example
- "Unique Capability" badge on Voice Agents card
- Responsive grid: 3 columns desktop, 2 tablet, 1 mobile

**2.6 Evolvable Products** (`components/sections/EvolvableProducts.tsx`)

- Timeline visualization (Month 1 → Month 3 → Month 6 → Year 1+)
- Feature grid: Modular Architecture, API-First, Data Foundation, Documentation
- Use Framer Motion for timeline animations

**2.7 Differentiators** (`components/sections/Differentiators.tsx`)

- 5 differentiator cards with emojis
- Each card: emoji, title, description, proof point
- Alternating light/dark background sections

**2.8 How It Works** (`components/sections/HowItWorks.tsx`)

- 4-step timeline: Discovery → Design → Build → Optimize
- Each step: number, title, duration, description, outcome
- Horizontal timeline with connecting lines

**2.9 Results/Social Proof** (`components/sections/Results.tsx`)

- Proof points grid: 100+ automations, 40-60% reduction, 2→20 team, 74% stat
- SynthPanel showcase card (internal proof)
- Placeholder for testimonials (structure ready)

**2.10 FAQ** (`components/sections/FAQ.tsx`)

- Accordion component (shadcn/ui)
- 7 FAQs from spec
- JSON-LD schema markup for SEO

**2.11 Final CTA** (`components/sections/FinalCTA.tsx`)

- Blue background section with two CTAs
- Email contact info

**2.12 Footer** (`components/sections/Footer.tsx`)

- Company info, links (Solutions, Company, Resources), contact, social, legal
- Copyright notice

**2.13 Main Page Assembly** (`app/page.tsx`)

- Import and arrange all sections in order
- Add smooth scroll behavior
- Implement section IDs for anchor links

**Files to create:**

- All section components listed above
- `app/page.tsx` main landing page
- `lib/constants.ts` with all copy data (services, FAQs, differentiators, etc.)

### Phase 3: Interactive Assessment (Days 8-12)

**3.1 Assessment Configuration** (`lib/constants.ts`)

- Define `assessmentConfig` array with 6 domains and questions
- Define `qualifyingQuestions` (BANT: timeline, budget, authority)
- Define `contactFields` for final form
- Scoring weights and maturity level thresholds

**3.2 Scoring Logic** (`components/Assessment/scoring.ts`)

- `calculateResults()` function:
  - Calculate domain scores from answers
  - Sum total score
  - Determine maturity level (ad_hoc, developing, established, optimized)
  - Calculate ROI estimates (hours saved, annual value, FTE equivalent)
  - Determine lead tier (hot/warm/nurture) from BANT answers
- `maturityLevels` object with ranges, colors, recommendations

**3.3 Assessment UI Components**

- `components/Assessment/AssessmentFlow.tsx`:
  - Multi-step form wrapper
  - Progress indicator
  - Step navigation (next/back)
  - State management for answers
- `components/Assessment/QuestionCard.tsx`:
  - Radio button options
  - Quick reply buttons (optional)
  - Question text and options rendering
- `components/Assessment/ResultsDisplay.tsx`:
  - Score display (large number with color)
  - Maturity level badge
  - Domain breakdown bars (recharts)
  - ROI estimate card
  - Recommendations list
  - Download PDF and Book Call CTAs

**3.4 Assessment Section** (`components/sections/Assessment.tsx`)

- Section wrapper with intro copy
- Renders AssessmentFlow component
- Scroll anchor: `id="assessment"`

**3.5 Assessment API Route** (`app/api/assessment/route.ts`)

- POST handler receives assessment data
- Validates required fields
- Saves to Supabase `leads` table
- Triggers n8n webhook (assessment submission workflow)
- Returns success/error response

**Files to create:**

- `components/Assessment/AssessmentFlow.tsx`
- `components/Assessment/QuestionCard.tsx`
- `components/Assessment/ResultsDisplay.tsx`
- `components/Assessment/scoring.ts`
- `components/sections/Assessment.tsx`
- `app/api/assessment/route.ts`
- Update `lib/constants.ts` with assessment config

### Phase 4: Chatbot Implementation (Days 13-16)

**4.1 Chatbot Configuration** (`lib/constants.ts`)

- `chatbotConfig` with greeting, triggers, FAQ responses
- `bantFlow` configuration with questions and scoring
- `humanHandoff` configuration

**4.2 Chatbot Components**

- `components/Chatbot/BeagleBotWidget.tsx`:
  - Floating button (bottom-right)
  - Chat window (slide-up modal)
  - Session management (localStorage for sessionId)
  - Proactive trigger logic (30s timer, scroll detection, exit intent)
- `components/Chatbot/ChatMessage.tsx`:
  - User and bot message bubbles
  - Quick reply buttons
  - Typing indicator
- `components/Chatbot/ChatInput.tsx`:
  - Text input with send button
  - Quick reply display
- `components/Chatbot/conversation.ts`:
  - Conversation state management
  - Message history storage
  - Intent detection (FAQ vs BANT vs general)

**4.3 Chatbot API Route** (`app/api/chatbot/route.ts`)

- POST handler receives message and sessionId
- Retrieves conversation history from Supabase
- Forwards to n8n webhook for processing
- Returns bot response with quick replies
- Handles special actions (show_calendly, collect_email)

**4.4 Chatbot Integration**

- Add BeagleBotWidget to `app/layout.tsx` (available on all pages)
- Implement Calendly modal trigger from chatbot

**Files to create:**

- `components/Chatbot/BeagleBotWidget.tsx`
- `components/Chatbot/ChatMessage.tsx`
- `components/Chatbot/ChatInput.tsx`
- `components/Chatbot/conversation.ts`
- `app/api/chatbot/route.ts`
- Update `lib/constants.ts` with chatbot config

### Phase 5: Backend Setup & Integrations (Days 17-21)

**5.1 Supabase Setup**

- Create Supabase project
- Database schema (`supabase/migrations/001_initial.sql`):
  - `leads` table: id, name, email, company, role, phone, scores (JSONB), maturity_level, lead_tier, created_at, updated_at
  - `chatbot_sessions` table: id, session_id, messages (JSONB), bant_state (JSONB), created_at, updated_at
  - Indexes on email, session_id, created_at
- Create `lib/supabase/client.ts` with client initialization
- Create `lib/supabase/types.ts` with TypeScript types

**5.2 n8n Workflow Setup**

- Workflow 1: Assessment Submission (`n8n/workflows/assessment-submission.json`)
  - Webhook trigger → Validate → Store Supabase → Generate PDF → Send email → Route by tier → Discord notification
- Workflow 2: Chatbot Handler (`n8n/workflows/chatbot-handler.json`)
  - Webhook trigger → Parse → Get session → Determine intent → Generate response (OpenAI) → Save session → Return response
- Workflow 3: Discovery Call Booked (`n8n/workflows/call-booked.json`)
  - Calendly webhook → Enrich lead → Update CRM → Send prep email → Create meeting brief → Discord notification
- Workflow 4: Post-Call Follow-Up (`n8n/workflows/post-call-followup.json`)
  - Scheduled trigger → Check conversion → Send follow-up emails

**5.3 PDF Generation**

- `app/api/pdf/route.ts` endpoint:
  - Receives assessment data
  - Uses library (pdfkit or puppeteer) to generate PDF
  - Template: Score, maturity level, domain breakdown, ROI, recommendations
  - Uploads to Supabase Storage
  - Returns PDF URL
- Alternative: Use n8n PDF generation node

**5.4 Email Integration**

- Configure Resend API key
- Email templates:
  - Assessment results email (with PDF attachment)
  - Discovery call prep email
  - Follow-up sequences
- Create `lib/email.ts` utility functions

**5.5 Calendly Integration**

- Embed Calendly widget component
- Configure webhook URL in Calendly settings
- Create modal component for Calendly popup

**Files to create:**

- `supabase/migrations/001_initial.sql`
- `lib/supabase/client.ts`
- `lib/supabase/types.ts`
- `n8n/workflows/assessment-submission.json`
- `n8n/workflows/chatbot-handler.json`
- `n8n/workflows/call-booked.json`
- `n8n/workflows/post-call-followup.json`
- `app/api/pdf/route.ts`
- `lib/email.ts`
- `components/CalendlyModal.tsx`

### Phase 6: SEO & Optimization (Days 22-24)

**6.1 Schema Markup**

- Organization schema in `app/layout.tsx`
- FAQPage schema in `components/sections/FAQ.tsx`
- Service schema for each service in `components/sections/Services.tsx`
- BreadcrumbList schema (if needed)

**6.2 Metadata & SEO**

- Update `app/layout.tsx` with:
  - Title, description, OG tags
  - Twitter card metadata
  - Favicon and apple-touch-icon
- Create `app/metadata.ts` for dynamic metadata
- Generate sitemap (`app/sitemap.ts`)

**6.3 llms.txt**

- Create `public/llms.txt` with company info, services, contact

**6.4 Analytics Setup**

- Google Analytics 4 integration (`lib/analytics.ts`)
- Event tracking:
  - Assessment started/completed
  - Chatbot opened/engaged
  - Discovery call booked
  - PDF downloaded
- Plausible analytics (optional)

**6.5 Performance Optimization**

- Image optimization (Next.js Image component)
- Code splitting (dynamic imports for heavy components)
- Font optimization (next/font)
- Lazy loading for below-fold sections

**Files to create:**

- `app/metadata.ts`
- `app/sitemap.ts`
- `public/llms.txt`
- `lib/analytics.ts`
- Update `app/layout.tsx` with metadata

### Phase 7: Testing & Deployment (Days 25-30)

**7.1 Testing**

- Test all form submissions
- Test assessment scoring logic
- Test chatbot conversation flows
- Test responsive design (mobile, tablet, desktop)
- Test browser compatibility
- Test n8n webhook integrations
- Test email delivery

**7.2 Environment Variables**

- Create `.env.local.example` with all required variables:
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - `SUPABASE_SERVICE_ROLE_KEY`
  - `N8N_WEBHOOK_ASSESSMENT`
  - `N8N_WEBHOOK_CHATBOT`
  - `RESEND_API_KEY`
  - `OPENAI_API_KEY` (for chatbot)
  - `NEXT_PUBLIC_CALENDLY_URL`
  - `DISCORD_WEBHOOK_URL`
  - `NEXT_PUBLIC_GA_ID`

**7.3 Deployment**

- Vercel project setup
- Environment variables configuration
- Domain configuration
- Supabase production database setup
- n8n production instance setup
- Final QA on production

**Files to create:**

- `.env.local.example`
- `.gitignore` (if not auto-generated)
- `README.md` with setup instructions

## Key Implementation Details

### Assessment Scoring Flow

```
User answers → Domain scores calculated → Total score → Maturity level → ROI estimate → Lead tier → Results displayed → Form submission → API → Supabase → n8n → Email + Notifications
```

### Chatbot Flow

```
User message → API → n8n (intent detection) → OpenAI response → Return to widget → Display message → Update session state
```

### Data Flow

```
Frontend (React) → API Routes (Next.js) → Supabase (Database) → n8n (Automation) → External Services (Email, Discord, Calendly)
```

## Dependencies Summary

**Core:**

- next@14+
- react@18+
- typescript@5+

**Styling:**

- tailwindcss@3+
- @radix-ui/* (via shadcn/ui)
- framer-motion@11+

**Forms & Validation:**

- react-hook-form@7+
- zod@3+

**Backend:**

- @supabase/supabase-js@2+
- resend@2+ (or sendgrid)

**Charts:**

- recharts@2+

**Icons:**

- lucide-react@latest

**Utilities:**

- clsx, tailwind-merge

## Success Criteria

- All 14 sections implemented and responsive
- Assessment fully functional with accurate scoring
- Chatbot operational with BANT qualification
- All forms submit to Supabase and trigger n8n workflows
- PDF generation working
- Email delivery configured
- SEO metadata and schema markup complete
- Performance: Lighthouse score 90+ on all metrics
- Mobile-responsive design verified