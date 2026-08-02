# Xelik.com Project Requirements Plan (PRP)

Stage 2: Generate PRP
Locked: 2026-07-31
Version: 1.0

---

## 1. Site Architecture

6 pages. All URLs lowercase, hyphen-separated.

| Page | URL | Primary Keyword | H1 Target |
|------|-----|-----------------|-----------|
| Home | / | online fitness coaching | Empower Your Best Self |
| About | /about | xelik fitness coaching | We Are XE |
| Coaches | /coaches | become an online fitness coach | Coach With Xelik |
| Clients | /clients | online personal trainer | Find Your Coach |
| Partners | /partners | fitness supplements | Our Partners |
| Blog | /blog | fitness coaching tips | The XE Blog |

Note on /about: Current site uses /we-are-xe. Migrating to /about for SEO. 301 redirect from /we-are-xe to /about must be configured at deployment. H1 stays "We Are XE" for brand continuity.

---

## 2. Keyword Strategy Summary

Primary target (home page): "online fitness coaching"
Secondary home target: "online personal trainer" (redirect via Clients page)

Two-sided market angle: Xelik targets BOTH "find a fitness coach" (client side) AND "become an online fitness coach" (coach side). No major competitor owns both sides. This is the primary SEO differentiation.

DataForSEO volume data (refreshed 2026-07-31):
- "online fitness coaching": 8,100/mo, competition index 16 (LOW) — primary target confirmed, unusually low competition for this volume
- "fitness coach online": 8,100/mo, same cluster as above, Google treats identically
- "online personal trainer": 6,600/mo, competition index 43 (MEDIUM)
- "online personal training": 6,600/mo, same cluster
- "virtual personal trainer": 1,000/mo but HIGH competition (67) — de-prioritized, win via related content not dedicated pages
- "become an online fitness coach": 20/mo but $26.60 CPC = extreme commercial intent, coach-side page target
- "how to start online personal training": 30/mo but $37.28 CPC = highest value per click in set, Blog post #3 target
- "personal trainer scottsdale": 320/mo, HIGH competition (81) — win via LocalBusiness schema + GBP, not dedicated page
- "performance coaching online": DROPPED — 10/mo, HIGH competition index 86

Strategy adjustments from data:
1. "online fitness coaching" low competition at high volume is rare. This is the site's primary organic opportunity.
2. "fitness coaching software" (70/mo, competition index 3) is an easy win by adding a technology paragraph to /coaches page.
3. Local Scottsdale terms are HIGH competition because in-person trainers dominate local pack. Win via schema and GBP, not page content.
4. Coach-side keywords have low volume but extremely high CPC ($26-37) — high commercial intent audience worth targeting even at low traffic.

See .planning/seo/keywords.json for full data with volume, competition index, and CPC per keyword.

---

## 3. Page Content Briefs

### Home (/)

Primary keyword: online fitness coaching
Secondary: fitness coach online, personal trainer scottsdale (schema only)
H1: Empower Your Best Self
Meta title (60 chars max): Online Fitness Coaching | Find or Become a Coach | Xelik
Meta description (155 chars max): Xelik connects coaches and clients through mentorship, technology, and community. Find your coach or grow your coaching business online.
Word count target: 600-900 words
Schema: Organization, LocalBusiness, FAQPage

Sections (in order):
1. Hero: H1 + subhead ("Whether you want to transform yourself or guide others, Xelik connects coaches and clients through mentorship, tools, and community.") + dual CTAs (Sign Up for Coaching / Sign Up to Be a Coach). GHL form embed E9WDARM9Uqq6jx0AGXZE or direct CTA to /clients and /coaches.
2. Two-sided value proposition: Left card (client side), right card (coach side). Each with icon, headline, 2-3 sentences, CTA button.
3. How Xelik Works: 3-step process. Step 1: Match with a coach. Step 2: Get a personalized plan. Step 3: Train and level up. Visual numbered section (01, 02, 03 format per fitbody.nl inspiration).
4. Testimonials: 3 cards (David, Tyler, Isaias). Photo + quote + name. Star rating or outcome metric.
5. Our Values: 3 columns (Longevity, Integrity, Sustainability). Icon + title + 2-3 sentences.
6. FAQ section (targets "how does online fitness coaching work", "is xelik right for me"): 4-6 questions. FAQPage schema.
7. Final CTA band: Gold background, dark text. "Ready to start?" + primary CTA button.

---

### About (/about)

Primary keyword: xelik fitness coaching (navigational/branded)
Secondary: online fitness coaching company, fitness coaching mentorship
H1: We Are XE
Meta title: We Are XE | The Story Behind Xelik Fitness Coaching
Meta description: Xelik was founded by athletes and coaches who lived the journey. Learn about our mission, founders, and the values that drive everything we build.
Word count target: 500-700 words
Schema: Organization, Person (Noah + Zaine)

Sections:
1. Hero: H1 "We Are XE" + mission statement paragraph (1 full paragraph, 50-80 words, expands from current 2-sentence version).
2. Founder cards: Noah McCashland and Zaine Gallagher. Each card: SVG portrait, name, title, 3-4 sentence bio (longer than current). Confirmed E-E-A-T content: specific credentials, real experience, dates.
   - Noah: CS degree UNL, former collegiate athlete, software development background, built Xelik from the intersection of fitness and tech.
   - Zaine: Nutrition education UNL, built in-person and online coaching practice, identified the tools gap coaches face, co-founded Xelik to solve it.
3. Core Values: Longevity, Integrity, Sustainability. Each with a 3-4 sentence expansion (not bullet fragments like current site).
4. Mission statement section: Full paragraph version of "We aim to optimize client success in reaching health and performance goals through sustainable partnerships."
5. CTA: "Ready to find your coach?" button linking to /clients.

---

### Coaches (/coaches)

Primary keyword: become an online fitness coach
Secondary: online coaching platform for trainers, coach with xelik
H1: Coach With Xelik
Meta title: Become an Online Fitness Coach | Xelik Coach Platform
Meta description: Xelik gives coaches the mentorship, technology, and community to build a thriving online coaching business. Apply to join our coach network.
Word count target: 500-700 words
Schema: Organization, FAQPage

Sections:
1. Hero: H1 + subhead ("We give passionate coaches the tools, mentorship, and community to build a coaching business that lasts.") + CTA (Sign Up to Be a Coach). GHL form embeds SgE0jSbt1TnJkZcDTEu8 and tQFqqgk9GQuazpIlBW9y.
2. What Xelik Gives Coaches: 3-column feature grid. Mentorship (paired with experienced coaches), Technology (Trainerize-powered delivery), Community (network of coaches growing together).
3. Coach profiles: Noah McCashland + Zaine Gallagher profile cards. Photo, name, specialty, short bio, CTA.
4. Coach testimonial (if available) or stat block ("coaches on the platform", client outcomes).
5. How to Join: 3-step process. Apply. Get matched. Start coaching. Simple numbered layout.
6. FAQ: 4 questions (Do I need certification? What technology do I need? How does Xelik support me? What are the requirements?).
7. CTA band: Apply to coach.

---

### Clients (/clients)

Primary keyword: online personal trainer
Secondary: virtual personal trainer, online personal training, find a fitness coach online
H1: Find Your Coach
Meta title: Find an Online Personal Trainer | Xelik Coaching
Meta description: Xelik matches you with a certified personal trainer for a customized fitness and nutrition plan. Get started with a free consultation today.
Word count target: 600-800 words
Schema: FAQPage, BreadcrumbList

Sections:
1. Hero: H1 + subhead + primary CTA (Sign Up for Coaching). GHL form embed E9WDARM9Uqq6jx0AGXZE.
2. Who We Coach: 4 client type cards (Fitness Beginners, Performance-Driven Athletes, Habit and Lifestyle Changers, Busy Professionals). Each card: icon, label, 2-3 sentence description.
3. What You Get: Feature list. Personalized program. Nutrition guidance. Coach check-ins. Progress tracking. Community access.
4. Testimonials: Evan and Karinee cards. Quote + outcome + name.
5. Process: How it works in 3 steps. (Free consult, get matched, start training).
6. FAQ: 5 questions (How much does it cost? How do I communicate with my coach? What if I have injuries? Do I need a gym? How quickly will I see results?).
7. CTA band.

---

### Partners (/partners)

Primary keyword: xelik fitness partners (navigational)
Secondary: recommended supplements, fitness supplement recommendations
H1: Our Partners
Meta title: Xelik Partners | Trusted Supplements and Performance Products
Meta description: Xelik partners with trusted brands in nutrition and performance. Discover our recommended supplements and products for your fitness journey.
Word count target: 250-350 words (intentionally shorter, affiliate-focused)
Schema: BreadcrumbList

Sections:
1. Intro paragraph: "We partner with brands that align with our values: evidence-backed, high quality, and built for performance."
2. Partner cards (2):
   - Elite Nutrition Omaha: Category label (Supplements), description (2-3 sentences), affiliate link (https://elitenutritionomaha.com/xelik), Order Now CTA.
   - VIVE Meds: Category label (Peptides), description (2-3 sentences including the current SKUs: semaglutide, retatrutide, BPC-157, tirzepatide), referral link (https://vivepeptides.com/?ref=NOAH18), Order Now CTA.
3. Disclaimer: "Affiliate links support Xelik. We only partner with products we personally use and recommend."

Note: No FDA claims on the peptides section. Keep descriptions factual and product-focused.

---

### Blog (/blog)

Primary keyword: fitness coaching tips (index page)
Secondary: online personal training advice, fitness coaching blog
H1: The XE Blog
Meta title: The XE Blog | Fitness Coaching Insights from Xelik
Meta description: Training advice, nutrition tips, and coaching insights from the Xelik team. Practical fitness content for coaches and clients.
Word count target (index): 150 words + blog card grid
Schema: BreadcrumbList

Seed posts (Stage 3 will write 1 to start):
1. "How Online Fitness Coaching Works (And Why It Beats a Gym Membership)" - targets "how online fitness coaching works", 800+ words
2. "What to Look for in an Online Personal Trainer" - targets "how to choose a personal trainer online", 700+ words
3. "How to Become an Online Fitness Coach in 2026" - targets "how to start online personal training", 900+ words

Index page structure:
- H1 + 1-sentence subhead
- Category filter row (All, Coaching, Nutrition, Performance)
- Blog card grid (3-column, thumbnail + title + date + excerpt + Read More)
- Featured post slot at top (first seed post)

---

## 4. Schema Strategy

| Schema Type | Pages | Key Fields |
|-------------|-------|------------|
| Organization | All | name, url, logo, sameAs (X, Instagram, TikTok), contactPoint |
| LocalBusiness | Home | name, address (8555 E Raintree Dr, Scottsdale AZ 85251), telephone (+1-402-665-4255), email, url |
| Person: Noah McCashland | About, Coaches | name, jobTitle, worksFor, alumniOf (UNL), sameAs |
| Person: Zaine Gallagher | About, Coaches | name, jobTitle, worksFor, alumniOf (UNL) |
| FAQPage | Home, Clients, Coaches | question/answer pairs per page |
| BreadcrumbList | All except Home | itemListElement chain |
| BlogPosting | Each blog post | headline, author, datePublished, image, description |

All schema delivered as inline JSON-LD script tags in Astro page head. One schema block per type per page. Validated via Google Rich Results Test before Stage 4 gate.

---

## 5. GHL Form Embed Plan

| Widget ID | Form purpose | Pages |
|-----------|-------------|-------|
| E9WDARM9Uqq6jx0AGXZE | Sign Up for Coaching | Home (hero), Clients (hero) |
| SgE0jSbt1TnJkZcDTEu8 | Sign Up to Be a Coach | Home (hero alt), Coaches (hero) |
| tQFqqgk9GQuazpIlBW9y | Sign Up to Be a Coach (alt) | Coaches (secondary placement) |

Implementation: Astro component `GHLEmbed.astro` wraps each widget in an iframe with `loading="lazy"` and a defined min-height so page layout does not shift. Forms tested post-deploy to confirm CRM submissions land in GHL.

---

## 6. Astro Component Inventory

### Layout
- `Layout.astro` - root layout (head, nav, footer, slot)
- `BaseHead.astro` - meta, canonical, OG, Twitter card, Google Fonts preconnect, JSON-LD slot
- `Nav.astro` - sticky header, XE mark (transparent PNG) + "Xelik" in Montserrat 700, nav links, mobile hamburger
- `Footer.astro` - NAP, social links, legal links, SMS disclaimer

### UI Primitives
- `Button.astro` - variants: primary (gold bg, dark text), secondary (outline gold), ghost
- `Card.astro` - generic card with slot
- `Section.astro` - section wrapper with background variant prop (dark, surface, light, gold)
- `Badge.astro` - category label chip

### Page Sections
- `Hero.astro` - full-bleed hero with slot for headline, subhead, CTAs. Background: dark image with charcoal overlay.
- `TwoColumn.astro` - 50/50 split with image + text, reversible prop
- `FeatureGrid.astro` - 2 or 3 column card grid with icon, title, body
- `NumberedProcess.astro` - 01/02/03 step layout (fitbody.nl-inspired)
- `TestimonialGrid.astro` - 2-3 column testimonial card layout
- `StatBar.astro` - horizontal stat strip (e.g. "500+ clients coached")
- `FAQAccordion.astro` - accessible expand/collapse FAQ
- `CTABand.astro` - full-width CTA section, gold or dark variant
- `ValueCards.astro` - 3-up values/features display

### Content-Specific
- `CoachCard.astro` - founder/coach card with SVG portrait, name, title, bio, CTA
- `PartnerCard.astro` - partner logo, category badge, description, affiliate CTA
- `BlogCard.astro` - thumbnail, title, date, excerpt, Read More link
- `GHLEmbed.astro` - iframe wrapper for GHL form widgets

### SEO
- `JsonLd.astro` - renders JSON-LD schema as script tag in head
- `BreadcrumbList.astro` - generates BreadcrumbList schema + optional visible breadcrumb UI

---

## 7. Animation and Motion Direction

Based on Noah's inspiration references (thegrind.nl, fitbody.nl, eatnaked.co):

- Entrance animations: Sections fade-in and slide-up on scroll (Intersection Observer, no library needed). Subtle, 300-400ms, ease-out.
- Hero: Full-bleed background with dark overlay. Optional subtle parallax on background image.
- Geometric overlays: Angular XE-style graphic elements as decorative SVG accents between sections (inspired by thegrind.nl chalk-line graphics). Use charcoal + gold color.
- Number counters: Stats animate from 0 to final value on scroll enter.
- Hover states: Button scale 1.02 on hover, 150ms. Card lift (box-shadow increase) on hover.
- No heavy JS animation libraries. CSS transitions + vanilla Intersection Observer only. Keeps Core Web Vitals clean.
- eatnaked.co animation specifics: Pending Noah confirmation on which specific effects to target (site 403s on fetch). Reference to be captured in .planning/references/features/ once confirmed.

---

## 8. Technical Specs

| Item | Spec |
|------|------|
| Framework | Astro 4.x with React integration for interactive components |
| Adapter | @astrojs/cloudflare (Cloudflare Pages + Workers) |
| Styling | Tailwind CSS v3 (utility-first, tree-shakeable) |
| Icons | Lucide React (replaces Font Awesome) |
| Fonts | Google Fonts: Montserrat + Open Sans (self-hosted via fontsource in build) |
| Images | Astro Image (built-in), WebP conversion, lazy load, srcset |
| Analytics | GA4 via gtag.js (async, defer) |
| Sitemap | @astrojs/sitemap (auto-generated at build) |
| SEO | Vanilla JSON-LD + BaseHead component (no Astro SEO plugin needed) |
| Forms | GHL iframe embeds (no custom form backend required) |
| Repo | XelikDevelopment org on GitHub |
| Deploy | Cloudflare Pages (auto-deploy on push to main) |
| Staging | Cloudflare Pages preview URL (auto per branch) |
| Production | xelik.com (DNS cutover from GHL, single CNAME change) |

---

## 9. Design Direction Summary

Derived from brand tokens + inspiration sites (thegrind.nl, fitbody.nl):

- Dark-first layout. Charcoal (#23232D) as the default background.
- Crimson (#CC1C1C) as the single accent. CTAs, highlights, numbered steps, active states. No other accent.
- White XE mark (transparent PNG) in nav. Crimson XE mark in hero and social contexts.
- Montserrat 700-800 for headlines. Open Sans 400-500 for body.
- Section rhythm: alternate charcoal and dark-gray (#3B3B45) backgrounds. Occasional white section for high-contrast moment.
- Photography: Real people training. Authentic. Not stock.
- Geometric SVG decorative elements: Angular, XE-inspired, subtle. Gold or white at low opacity.
- Spacing: Generous. Desktop section padding 80-120px vertical. Mobile 48-64px.
- Max content width: 1200px. Centered.
- Anti-AI rule (HARD): All copy must read as human-specific. No generic superlatives, no uniform bullet lists, no coaching-industry boilerplate. Every sentence must be something only Xelik could say. If it reads like it came from a template, rewrite it.

---

## 10. Pre-Stage 3 Checklist

Before Stage 3 (Execute PRP) opens, the following must be true:

- [x] Site architecture approved (6 pages, URLs locked)
- [x] Keyword map complete (30 keywords across 5 pillars in keywords.json)
- [x] Competitor analysis complete (3 competitors in competitors.json)
- [x] Schema strategy documented
- [x] Content briefs written for all 6 pages
- [x] Component inventory complete
- [x] GHL form embed plan confirmed
- [x] Animation direction documented
- [x] Tech stack confirmed (Astro + Tailwind + Cloudflare Pages)
- [x] Noah approves PRP via gate review doc (2026-07-31)
- [x] Decision 1 locked: Blog launches with all 3 seed posts (Option B)
- [x] Decision 2 locked: URL migrates to /about with 301 from /we-are-xe
- [x] Decision 3 locked: Sprout drafts founder bios from available info (Option A)
- [x] DataForSEO keyword volumes validated (credits reupped 2026-07-31)
- [ ] eatnaked.co animation specifics confirmed (can proceed without, Stage 3 to-do)
