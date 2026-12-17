# Her Shift design contract (v2, photo-led)

Built from: taste-skill (product kind), hallmark floor, ui-ux-pro-max, unslop. Applies to every page of this theme.

## Direction
Editorial and warm. Real-looking women at work lead every screen. One idea per screen, big serif type, quiet chrome.

## Color (tokens in assets/her-shift-v.css)
Palette "Strawberry Pop + Sunshine" (Gabi's pick, 17.12.2026, from the moodboards):
- White `--pg` page, Milk `--p` #FFF0F3 and `--p2` #FFE1EB section bands
- Text black #111 (`--ink`). No dark bands: former dark bands are light pink `--p2` or hot pink `--hp` with black text (Gabi 17.12)
- Button pink `--r` #E0006A (white text passes 4.5:1), prices, links
- Hot Pink `--hp` #FF2D87 decorative only: dots, numbers, ticks, packs (fails as small text on white)
- Sunshine `--y` #FFD400: only the offer chip and cart count (Gabi wants very little yellow). `--l` now maps to hot pink.

## Type
- Bowlby One (400 only, font-synthesis off) for headings and logo, no negative tracking.
- Karla 400 to 800 for body, 17px base.
- No eyebrows in tracked caps, no middle-dot meta strings. Small labels are sentence case, 15px, raspberry.

## Photos
- AI stand-ins from Higgsfield in Shopify Files (`hs-*.png`). They are mood images, never presented as customers or results.
- 4:5 for cards, full-bleed for hero, story and closing. Radius 20px on cards.
- Replace with real photography when available. The story photo is not Gabi's mother.

## Components
- `.v-btn` lime pill (primary), `.v-btn--r` raspberry, `.v-btn--ink` aubergine. Hover lifts 2px, arrow nudges, press scales .98.
- `.v-link` underline that draws out on hover.
- Sections: v-hero, v-who, v-steps, v-night, v-truth, v-feature, v-promise, v-story, v-close.

## Motion
- Hero entrance in CSS (staggered rise, photo settles from 1.08 scale).
- Lenis smooth scroll; drawers stop it.
- GSAP ScrollTrigger: photo parallax, night-shift line fill, promise counter to 90.
- Scroll reveal via IntersectionObserver; content is visible without JS.
- `prefers-reduced-motion`: everything static.

## Rules
- No invented reviews, numbers or seals. No drug names. Claims with * point to the FDA footnote.
- Never `transition: all`. `overflow-x: clip` on html. Focus-visible outline in raspberry.
