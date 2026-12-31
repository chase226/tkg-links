# Shatterglass teardown

Source: https://enaybil.com/shatterglass/  
Fetched: 31 Dec 2026. HTML is one file (~114 KB) with inline CSS (~53 KB) and inline JS. Fonts come from Google Fonts. Demo clip data is `s/demo/data.js`.

This is the blueprint for the AIRES sales page. Copy the structure, spacing, type, and motion. Do not copy Shatterglass product claims, videos, or brand.

## Page rhythm

The page is a dark film-plate hero, then a warm paper page of rounded cards, one dark fluted band, and a dark closing card.

1. Fixed nav, transparent over the hero, solid paper after the hero.
2. Hero: copy on the left, a live product stage on the right, job tabs along the bottom.
3. Platform panel: how the product and the model share the work.
4. Statement row: one large sentence plus a short "built for" card.
5. Jobs: a list of jobs beside a real product stage.
6. Examples: real outputs, not text boxes.
7. Proof band: dark, one quote, real frames.
8. How it works: a click-through demo of the actual workflow.
9. What you get: a 3-column inclusion grid.
10. Plans: do-it-yourself card beside a dark done-with-you card.
11. FAQ: sticky left heading, accordion on the right.
12. Closing card with a giant wordmark, then a quiet footer.

CTA rhythm: a primary pill in the nav, two pills in the hero, a full-width pill on each plan, and the same primary pill again in the close. Price is always next to the button, never buried.

## Tokens

| Token | Value |
| --- | --- |
| Page | `#F3F3F1` |
| Card | `#FFFFFF` |
| Ink | `#111214` |
| Secondary ink | `#2B2D33` |
| Mute | `#6A6E78` |
| Faint | `#A9ADB6` |
| Muted headline word | `#9EA2AB` |
| Line | `rgba(17,18,20,.08)` |
| Strong line | `rgba(17,18,20,.14)` |
| Accent | `#2F6BFF` |
| Accent wash | `linear-gradient(90deg,#2F6BFF,#5AA2FF 55%,#9CD0FF)` |
| Dark plate | `#06070B` |
| Dark card | `#131417` |
| Success | `#18B26B` |
| Display | Funnel Display, weight 400–500, tracking `-0.04em` to `-0.045em` |
| Body | Inter Tight, 16px / 1.55 |
| Max width | 1400px |
| Gutter | `clamp(18px, 3.4vw, 56px)` |
| Radius | 28px cards, 999px pills, 36px close card |
| Ease | `cubic-bezier(.22, 1, .36, 1)` |

## Type scale

- H1: `clamp(44px, 5.9vw, 92px)`, weight 500, line-height `.98`. At 1440px the rendered size is about 85px.
- H2: `clamp(32px, 3.8vw, 60px)`, weight 400, line-height `1.03`. At 1440px about 55px.
- Second line of a headline is often the muted gray `#9EA2AB`, or the accent blue.
- Hero lede: 17.5px, max 40ch, white at 86%.
- Section support copy: 17px, mute, max 44ch.
- Card titles: 24–27px display.
- Body in cards: 15–15.5px mute.
- Nav links: 14.5px.
- Buttons: 15.5px / 500, height 50px. Small nav button: 40px / 14px.
- Price: `clamp(64px, 7vw, 104px)` display, tracking `-0.05em`.

## Grid and spacing

- Sections use padding-top `clamp(76px, 8vw, 128px)`. No cramped stacks.
- Section heads are a 2-column grid: headline `1fr`, support copy `.7fr`, gap 16px 56px, aligned to the end, margin-bottom 34px.
- Cards share rows with a 16px gap. Radius 28px. Hairline `box-shadow: 0 0 0 1px` instead of a heavy border.
- Jobs bento is 12 columns, gap 16px. Cards span 5 / 7 / 4 and are at least 390–440px tall on desktop.
- Plan row is `5fr / 7fr`. The done-with-you card is the wider, darker one.
- FAQ is `.8fr / 1.2fr`, gap 56px. The left column sticks at `top: 104px`.
- Footer is 4 columns, padding 56px 0 28px.
- Mobile breakpoint that matters most is 640px and 1080px. Below 1080px, split rows become one column. Below 640px, the hero stage stacks under the copy.

## Hero

- Background `#06070B` with drifting blue radials and a vertical flute overlay.
- Nav height 72px. Logo, links, price, white pill.
- Eyebrow chip: glass pill with a small "New" badge.
- Headline is two lines. The second line is the offer, in blue.
- Two CTAs: white primary, glass secondary.
- Fine print under the buttons states the price in one line.
- Right stage: a frosted run-list that checks off jobs, beside a real product frame.
- Bottom of the hero is a tab row. The active tab draws a white progress line.

## Product shots

Shatterglass never uses a repeated text card as the proof. Every claim sits next to a real frame: a phone, a timeline, a before/after slider, a file row, a dashboard. Frames have a dark stage, a hairline, and a soft shadow. Captions are short and sit under the frame.

## Pricing

- Headline split: ink line, then muted line. "Set it up yourself, or have us build it."
- Left card is light, with a blue flute wash, a huge price, check rows, and a black full-width button.
- Right card is near-black with a blue glow at the bottom, white type, and a white full-width button.
- A small savings or setup note sits in a pill above the checks.
- Mobile stacks the cards. The dark card stays dark.

## FAQ

- Left: kicker, "Good to know", one line of contact.
- Right: native `details`. Summary is display type, 19–23px. A chevron rotates open. Answer is mute, max 62ch. Rows are separated by hairlines, not cards.

## Motion and scroll

- Nav switches to a blurred paper bar after the hero.
- Hero background drifts over 22s.
- Hero job tabs auto-advance; the headline word swaps with a blur and lift.
- Before/after slider eases on its own until dragged.
- Platform steps highlight in sequence while the section is on screen.
- A statement fills from dim to solid as it crosses the viewport.
- Example reels slide in a masked marquee and pause on hover.
- Buttons scale to `.985` on press. Arrow icons nudge 3px on hover.
- Reveal-on-scroll exists in the CSS but is turned off in the shipped JS (`if (false)`).
- `prefers-reduced-motion` kills animation and transition.

## What AIRES should take

- Same page color, type pairing, radius, gutter, and section spacing.
- Dark hero with the offer in the headline, a live demo on the right, and Chase's photo near the top.
- Accent the phrases Chase already liked: "hire your first assistant" and "AI team".
- Real screenshots and live demos in frames. No repeated generic text boxes.
- Plans as a light card and a dark card, not a spreadsheet.
- FAQ as a split accordion.
- Close with one dark card and one clear next step.
- Keep AIRES content: 7 bots, free Skool, Pro, Install, consult, single bots, and the guarantee.
