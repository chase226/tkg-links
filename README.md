# Chase Kincer — Link in Bio

Mobile-first conversion page for Chase Kincer, The Kincer Group, and AIRES.

Live: https://links.thekincergroup.com/

AIRES sales page: https://links.thekincergroup.com/aires/

Booking page: https://links.thekincergroup.com/book/

The AIRES app lives in `aires/`. Stripe payment links stay in `aires/src/config/catalog.ts` until they exist. Thank-you pages use `#/thank-you/<slug>` and also accept `/aires/thank-you/<slug>`. Delivery downloads are loaded only on those thank-you pages.

## Edit links in 10 seconds

Open `src/config/links.ts`.

- Swap the hero portrait by replacing `public/media/chase.jpg` or changing `HERO_PHOTO_URL`.
- `teslaReferralUrl` is Chase's live Tesla referral link and opens in a new tab.
- `URLS.wisprFlow` is Chase's live Wispr Flow referral link and opens in a new tab.
- Add Meta, TikTok, or GA4 IDs to `META_PIXEL_ID`, `TIKTOK_PIXEL_ID`, and `GA4_ID`. Scripts load only when an ID is set.
- Cash Offer stays non-clickable with a Coming soon badge until `/cash-offer/` is ready.

## Local

```bash
npm install
npm run dev
```

## Notes

- Text uses `sms:+14439032271` so iPhone opens Messages to (443) 903-2271.
- Join AIRES on Skool is the featured agents CTA.
- Book a call opens `/book/`, which embeds Chase's Cal.com events.
- YouTube uses the live channel `https://youtube.com/@chasekincer`.
