# Xelik Brand Guide v1.0

Stage 1: Brand Asset Protocol
Locked: 2026-07-31
Source: Live site CSS audit + Drive asset review

---

## Logo

The XE mark is a bold geometric monogram where the X and E share a vertical spine. Angular, no curves, no serifs. The design reads as performance-coded and athletic without being a generic sports logo.

Three confirmed variants:
- Dark mark on light: use on white or light-gray backgrounds
- White mark on dark: use in nav, hero, and footer (primary digital use)
- Gold outline/filled on black: premium contexts and social media

The XE mark is used as the standalone icon across the site. No standalone Xelik wordmark file exists. The current live site pairs the mark with Montserrat text. Carry this pattern into the Astro build.

Minimum digital size: 24px height. Clear space equal to one X-stroke width on all sides.

Founder assets: Noah and Zaine each have SVG portrait illustrations. High-quality, large files. Use on We Are XE and Coaches pages.

---

## Color Palette

Primary dark (charcoal): #23232D
Used as the main background across the site. The site is a dark-mode-first design.

Secondary dark (dark gray): #3B3B45
Card backgrounds, secondary sections, subtle differentiation from primary dark.

Crimson accent: #CC1C1C
The brand accent. Used in CTAs, highlights, active nav states, and numbered steps. This is the visual signal for action. Named "gold" in the Tailwind config for historical reasons — the visual intent is crimson red.

Crimson light: #E03333
Hover states on crimson elements.

Crimson dark: #A01010
Pressed states and depth variation.

White: #FFFFFF
Text on dark backgrounds. Logo mark on dark. Light section backgrounds.

Light gray: #CBD5E0
Muted body text on dark backgrounds. Borders. Secondary text.

The site is dark-first. Light sections exist but are secondary. The Astro build should maintain this: charcoal background default, white sections for contrast moments, gold for action.

CTA pattern: Crimson background (#CC1C1C) with white text (#FFFFFF). High contrast, action-coded.

---

## Typography

Headlines: Montserrat (Google Fonts)
Weights in use: 600, 700, 800, 900
Used for H1, H2, H3, nav, CTAs, section labels.
Character: geometric, modern, slightly condensed feel at heavy weights.

Body: Open Sans (Google Fonts)
Weights in use: 400, 500, 600
Used for paragraphs, captions, form labels, footer.
Character: highly legible at small sizes, neutral, no personality conflict with Montserrat.

Icons: Font Awesome 5 Free on the current GHL site.
In the Astro build: replace with Heroicons or Lucide React (lighter, tree-shakeable, no CDN dependency).

---

## Voice

The current site copy is motivational but thin. The rebuild expands content depth while keeping the same voice direction.

Confirmed vocabulary on current site: empower, optimize, mentorship, community, sustainable, long-term, compound.

Tone direction: direct, confident, athlete-to-athlete. No hype. No quick-fix promises. Performance backed by process.

Anti-patterns to avoid in all copy:
- "Transform your body in 30 days" style claims
- Excessive punctuation (!!! or ALL CAPS urgency)
- Vague outcomes without specifics
- Bro culture language
- AI-generated-sounding copy: generic superlatives ("cutting-edge", "elevate your journey", "unlock your potential"), lists of 3 identical-length bullet points, corporate filler, anything that sounds written by a content farm
- Passive constructions that remove Noah and Zaine as real humans with real opinions
- Hedging language ("may help", "could potentially", "designed to support")

Anti-AI rule (HARD): Every page must read as if a specific human wrote it with specific knowledge. Concrete over abstract. Sentences that could only apply to Xelik, not any coaching company. If a sentence works equally well on a competitor's site, rewrite it.

---

## What the Rebuild Inherits vs. What Changes

Inherits:
- Dark-first color palette (#23232D primary)
- XE geometric mark and all existing logo variants
- Montserrat + Open Sans type stack
- Crimson accent (#CC1C1C) as the action color
- Founder SVG portraits

Changes:
- Content depth: every page goes from 100-300 words to 500-1000+ with keyword intent
- Typography hierarchy: enforce semantic H1/H2/H3 structure (not done on current GHL site)
- Schema layer: add JSON-LD throughout (current site has zero schema markup)
- Icon system: replace Font Awesome with Heroicons/Lucide
- Blog section: new, does not exist today
- Coaches page: rebuild with actual Noah + Zaine profile cards and bios
