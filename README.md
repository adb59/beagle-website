# Beagle AI Solutions Landing Page

A Next.js 14 landing page for Beagle AI Solutions featuring an interactive AI maturity assessment, chatbot, and full backend integrations.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS + shadcn/ui
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod
- **Icons**: Lucide React
- **Charts**: Recharts
- **Backend**: Supabase (database/auth)
- **Automation**: n8n (self-hosted)
- **Email**: Resend
- **Deployment**: Vercel

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.local.example .env.local
   ```
   Then fill in your environment variables.

3. **Set up Supabase**:
   - Create a Supabase project
   - Run the migrations in `supabase/migrations/001_initial.sql`
   - Add your Supabase URL and keys to `.env.local`

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Open [http://localhost:3000](http://localhost:3000)** in your browser.

## Project Structure

```
beagle_website/
├── app/                    # Next.js App Router pages and API routes
├── components/             # React components
│   ├── ui/                # shadcn/ui components
│   ├── sections/          # Landing page sections
│   ├── Assessment/        # Assessment components
│   ├── Chatbot/           # Chatbot components
│   └── layout/            # Layout components
├── lib/                   # Utilities and configurations
│   ├── supabase/          # Supabase client and types
│   └── constants.ts       # Content and configuration
├── public/                # Static assets
└── supabase/              # Database migrations
```

## Features

- **14 Content Sections**: Hero, Overview, Pain/Solutions, Services, etc.
- **Interactive Assessment**: AI Maturity Diagnostic with scoring and PDF generation
- **Chatbot**: BeagleBot widget with BANT qualification
- **Backend Integrations**: Supabase, n8n workflows, email automation
- **SEO Optimized**: Schema markup, metadata, sitemap
- **Responsive Design**: Mobile-first, works on all devices

## Environment Variables

See `.env.local.example` for all required environment variables.

## Deployment

The site is configured for deployment on Vercel. Make sure to:

1. Set all environment variables in Vercel dashboard
2. Configure Supabase production database
3. Set up n8n production instance
4. Configure domain and DNS

## License

Copyright © 2025 Beagle AI Solutions. All rights reserved.
