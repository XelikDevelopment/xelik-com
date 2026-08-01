# Roadmap: Xelik.com Website Rebuild

## Overview

Five gated stages aligned to the Sadie website build process. Intake was completed inline at project initialization on 2026-07-31. The critical path runs brand audit to PRP lock before any code is written. DNS cutover is a single record change (Cloudflare zone already active). The hardest constraint is the PRP (Stage 2): every page spec, keyword target, schema element, and Astro component structure must be locked before Stage 3 opens.

## Stages

**Stage Numbering:**
- Integer stages (1-5): Gated milestone work
- Decimal stages: Urgent insertions only

Each gate marked with [NOAH GATE] requires Noah approval before the next stage begins.

- [ ] **Stage 1: Brand Asset Protocol** - Audit existing XE brand assets (logo, colors, typography, voice), document findings, produce brand token file [NOAH GATE]
- [ ] **Stage 2: Generate PRP** - Full project requirements plan: page architecture, keyword map, schema strategy, component inventory, content briefs for all 6 pages [NOAH GATE]
- [ ] **Stage 3: Execute PRP** - Build all pages in Astro from locked PRP. GHL forms re-embedded. Blog section scaffolded. SEO stack baked in.
- [ ] **Stage 4: Validate** - Core Web Vitals audit, schema validation via Google Rich Results Test, on-page SEO review, mobile QA, accessibility pass [NOAH GATE]
- [ ] **Stage 5: Deploy** - Cloudflare Pages deployment, DNS cutover from GHL, Search Console + GA4 connect, GBP update

## Stage Details

### Stage 1: Brand Asset Protocol
**Goal:** Lock the existing XE brand into a documented token file so Stage 3 build has no ambiguity on colors, fonts, logo usage, or voice.
**Depends on:** Intake (complete)
**Success criteria:**
  1. Logo file(s) retrieved and archived to brand/
  2. Color palette documented (hex values confirmed from live site CSS)
  3. Typography stack documented (web fonts + fallbacks)
  4. Brand voice guide written (tone, vocabulary, phrases to use/avoid)
  5. Brand token file produced at .planning/brand/tokens.json
  6. Noah-approved via Google Doc gate review
**Plans:** TBD

### Stage 2: Generate PRP
**Goal:** Project Requirements Plan locks all page specs, keyword targets, schema strategy, and component inventory before one line of code is written.
**Depends on:** Stage 1
**Success criteria:**
  1. Site architecture approved: 6 pages (Home, We Are XE, Coaches, Clients, Partners, Blog index) + URL slugs locked
  2. Keyword map complete: minimum 30 keywords across transactional + informational intent, stored in .planning/seo/keywords.json
  3. Competitor analysis complete: minimum 3 direct competitors audited for keyword gaps and Core Web Vitals, stored in .planning/seo/competitors.json
  4. Schema strategy documented: Organization, LocalBusiness, Person (Noah + Zaine), FAQPage, BreadcrumbList
  5. Content brief written for every page (H1, H2s, word count target, primary keyword, secondary keywords, CTA)
  6. Component inventory complete: Astro component list + props for all reusable elements
  7. GHL form embed plan confirmed: which widgets appear on which pages
  8. Noah-approved via Google Doc gate review
**Plans:** TBD

### Stage 3: Execute PRP
**Goal:** All 6 pages built in Astro from the locked PRP. No design decisions made in this stage; everything is already specified.
**Depends on:** Stage 2
**Success criteria:**
  1. Astro project scaffolded at projects/xelik-com/site/ with Cloudflare Pages adapter
  2. All 6 pages built with locked content, semantic heading hierarchy, and correct keyword placement
  3. Every page has title tag (60 chars max), meta description (155 chars max), canonical URL
  4. JSON-LD schema blocks implemented for all schema types from Stage 2
  5. All 3 GHL form widgets re-embedded as iframes on correct pages
  6. Blog index page + at least 1 seed post built and optimized
  7. Images: WebP, lazy load, descriptive alt text on every image
  8. Footer: NAP (8555 E Raintree Dr, Scottsdale AZ 85251), phone, email, social links, SMS compliance, Privacy Policy link
  9. Deploys successfully to staging.xelik.com (Cloudflare Pages preview URL)
**Plans:** TBD

### Stage 4: Validate
**Goal:** Every quality gate passes before DNS cutover is authorized.
**Depends on:** Stage 3
**Success criteria:**
  1. PageSpeed Insights: mobile score >= 90 on all 6 pages
  2. Google Rich Results Test: valid results for LocalBusiness, Person, FAQPage, BreadcrumbList on relevant pages
  3. GHL forms submit end-to-end and land in GHL CRM correctly
  4. All pages render correctly on iPhone 14 and a common Android viewport (375px, 390px)
  5. No broken links (internal or external)
  6. Privacy Policy page live and linked in footer
  7. robots.txt and sitemap.xml present and correct
  8. Noah reviews staging URL and approves
**Plans:** TBD

### Stage 5: Deploy
**Goal:** Site is live at xelik.com with analytics connected and GBP updated.
**Depends on:** Stage 4
**Success criteria:**
  1. Cloudflare Pages project connected to GitHub repo (XelikDevelopment org)
  2. DNS CNAME updated in Cloudflare from GHL to Cloudflare Pages
  3. Production site resolves at xelik.com with SSL valid
  4. Google Search Console connected, sitemap.xml submitted
  5. GA4 tracking verified (pageviews registering on production domain)
  6. Google Business Profile website URL updated to xelik.com
  7. GHL forms confirmed working in production environment
  8. Old GHL site deactivated or set to redirect
**Plans:** TBD

## Progress

**Execution order:** 1 to 2 to 3 to 4 to 5 (sequential, no stage skipping)
**Gates requiring Noah approval:** 1, 2, 4

| Stage | Name | Status |
|-------|------|--------|
| 1 | Brand Asset Protocol | In Progress |
| 2 | Generate PRP | Pending |
| 3 | Execute PRP | Pending |
| 4 | Validate | Pending |
| 5 | Deploy | Pending |
