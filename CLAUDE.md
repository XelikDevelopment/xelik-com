# Xelik | Website Rebuild

**Project:** Xelik.com rebuild on Astro + Cloudflare Pages
**Type:** sadie-project
**Client:** Xelik (Noah McCashland + Zaine Gallagher)
**Initialized:** 2026-07-31
**Delivery model:** Delivered-and-done (Sprout-managed, no client CMS)

## Core Value

A coach or client searching for online fitness coaching finds Xelik, immediately understands what sets it apart from generic coaching platforms, and takes one clear action: book a free consultation or apply to coach.

## Business Details

| Field | Value |
|-------|-------|
| Business name | Xelik |
| Address | 8555 E Raintree Dr, Scottsdale AZ 85251 |
| Phone | +1 402-665-4255 |
| Email | support@xelik.com |
| Current site | xelik.com (on Go High Level) |
| Founders | Noah McCashland, Zaine Gallagher |
| Social | @xelik on X, Instagram, TikTok |

## Technology Stack

| Layer | Decision |
|-------|----------|
| Framework | Astro + React components |
| Hosting | Cloudflare Pages |
| DNS | Cloudflare (Zone ID: 2ca11f712e02ec65d464d2d81840bf4b, already active) |
| CRM | GHL (keep as-is, forms re-embedded as iframes) |
| CMS | None (Sprout-managed) |
| Analytics | GA4 |

## Pages

| Page | Current state | Rebuild target |
|------|--------------|----------------|
| Home | Live on GHL, thin content | Keyword-rich hero, value prop, testimonials, CTA |
| We Are XE | Live, founders + mission | Expanded about, E-E-A-T bio section |
| Coaches | Live, sparse | Noah + Zaine profile cards with bios and photos |
| Clients | Live, thin | 4 client segments, testimonials, social proof |
| Partners | Live, 2 affiliates | Static affiliate cards (Elite Nutrition + VIVE Meds) |
| Blog | Does not exist | Content marketing section, fitness + performance topics |

## GHL Forms (re-embed as iframes)

| Form | Widget ID | Placement |
|------|-----------|-----------|
| Sign Up for Coaching | E9WDARM9Uqq6jx0AGXZE | Home, Clients pages |
| Sign Up to Be a Coach (1) | SgE0jSbt1TnJkZcDTEu8 | Home, Coaches pages |
| Sign Up to Be a Coach (2) | tQFqqgk9GQuazpIlBW9y | Home, Coaches pages |

## Constraints

- No CMS: all content changes go through Sprout (code edits)
- GHL stays as CRM backend: no form replacement in this rebuild
- No Vercel: Cloudflare Pages only
- No em dashes or en dashes anywhere in site copy or code comments
- Scottsdale local SEO: secondary priority, included via LocalBusiness schema + footer NAP

## Phase Status

| Phase | Name | Status |
|-------|------|--------|
| 1 | Brand Asset Protocol | Approved |
| 2 | Generate PRP | Approved |
| 3 | Execute PRP | In Progress |
| 4 | Validate | Pending |
| 5 | Deploy | Pending |

## Key Docs

| Doc | Location |
|-----|----------|
| Project analysis one-pager | https://docs.google.com/document/d/13TFEOzV7r9IIN3opjL-TXUTQcSVkK1VF6l3TwG0_0JA/edit |
| Stage 1 gate review | https://docs.google.com/document/d/1WfZ00Q-dZry2oGQEjS6OW8BIuHHFi0gZ6W7P2eIAXT4/edit |
| Stage 2 gate review (PRP) | https://docs.google.com/document/d/1ui-H2qhAW0--SGxNx5-df1vaKIIPEDCU-gEbVIsr3jw/edit |
| PRP | .planning/prp/PRP.md |
| ROADMAP | .planning/ROADMAP.md |
| STATE | .planning/STATE.md |
| SEO keywords | .planning/seo/keywords.json |
| SEO competitors | .planning/seo/competitors.json |
| Audit log | .planning/audit-log.md |
| Drive mirror | https://drive.google.com/drive/folders/1CyqgC1ZE5W3btK7V09nqEAnDQ7zB-LOI |
