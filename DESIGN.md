# Her Shift – Design contract

## Brand overview
Supplements for hardworking US women (nurses, CNAs, retail, servers, moms on their feet all day). Clock-In before the shift (fat burn + steady energy), Clock-Out right after the post-shift meal (craving blocker), The 12-Hour Stack (both). Feeling: recognition and relief. "It's not your fault, it's the shift." Warm, direct, never shaming.

## Design thesis
A time card for her day: bold raspberry blocks, soft pink breathing room and one lime punch per screen, set in a confident serif.

## Colors (tokens in assets/her-shift-tn.css)
| Name | Value | Token | Role |
|---|---|---|---|
| Raspberry | #B5174F | --r | Headlines, buttons, prices, dark bands |
| Raspberry dark | #9C1443 | --rd | Hover on raspberry |
| Soft Pink | #FCE4EC | --p | Section backgrounds, text on raspberry |
| Lime | #C6F135 | --l | Accent only: primary CTA on raspberry, badges, the logo dot (max ~10% of a page) |
| Lime dark | #B3DE2E | --ld | Hover on lime |
| Ink | #2A0E17 | --ink | Body text on white |
| White | #FFFFFF | --pg | Page background |
Lime is never text and never sits alone on pink. Shades only as transparency of these colors.

## Typography
Fraunces 600/700 for headlines (sentence case, no all caps), DM Sans 400/500/700 for body, UI and buttons. Fallbacks: Georgia / system-ui.
H1 36/40 mobile, 56/60 desktop. H2 28/34, 40/46. Body 17/26, 18/28.

## Spacing and composition
8 px grid. Container 1280 px, 20 px side padding mobile, 40 px desktop. Section spacing 64 mobile / 112 desktop. Radius: cards and images 20 px, buttons pill, inputs 14 px. Shadow only `0 8px 24px rgba(91,31,63,.08)`.

## Components
- Primary button: lime pill, raspberry text, 56 px high, full width on mobile.
- Secondary button: raspberry pill, pink text.
- Plan cards (t-main-product): radio cards for 3/2/1 months, 3 months preselected with "Buy 2, Get 1 Free" badge.
- Time card (h-hero): shift timeline with Clock-In / Clock-Out punches.
- Promise block (h-promise): raspberry band, lime 90-day seal.
- Header t-header, footer t-footer, cart drawer hs-cart-drawer.

## Dos and don'ts
- Do write by shift, not clock ("before your shift", "after your meal at home").
- Do mark effect claims with * and keep the FDA disclaimer in footer and PDP.
- Don't invent reviews, numbers, values, seals, stock levels or delivery times.
- Don't use drug names. Don't use before/after imagery or shaming words.
- Review UI stays hidden until real reviews exist (Judge.me).

## Motion
Calm and functional: fades and short slides (200–300 ms, ease-out), no looping attention-grabbers, respect prefers-reduced-motion.
