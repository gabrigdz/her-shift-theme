# Her Shift design contract (v2, photo-led)

Built from: taste-skill (product kind), hallmark floor, ui-ux-pro-max, unslop. Applies to every page of this theme.

## Direction
Editorial and warm. Real-looking women at work lead every screen. One idea per screen, big serif type, quiet chrome.

## Color (tokens in assets/her-shift-v.css)
- White `--pg` page, Aubergine `--au` #2B0D1C text and dark bands (night timeline, footer, stack bar, closing scrims)
- Raspberry `--r` #B5174F headings accents, prices, secondary buttons, numbers
- Soft Pink `--p` #FCE4EC section bands (steps, promise, feature pink)
- Lime `--l` #C6F135 only for the primary CTA, timeline fill and tiny dots. Never as a band.
- Raspberry is no longer used as a full section background.

## Type
- Fraunces 600 for headings, tight leading (0.98 to 1.05), negative tracking. Fraunces italic 500 for one accent line (hero).
- DM Sans 400/500/600/700 for body, 17px base.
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
