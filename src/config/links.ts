/**
 * Chase Kincer — link-in-bio configuration
 *
 * Edit this file to update every public URL, social profile, pixel ID,
 * and referral offer.
 *
 * Tesla: set `teslaReferralUrl` to the live referral link.
 * The Tesla card stays visible and non-clickable until that value is a real URL.
 */

const assetBase = import.meta.env.BASE_URL;

/** Full-bleed hero portrait. Local copy of Chase's photo from thekincergroup.com. */
export const HERO_PHOTO_URL = `${assetBase}media/chase.jpg`;

/**
 * Chase's live Tesla referral URL.
 * Leave empty to keep the Tesla card non-clickable.
 */
export const teslaReferralUrl =
  "https://tesla.com/get-app/referral?code=tyler913262";

export const PROFILE = {
  name: "Chase Kincer",
  subtitle: "Maryland Real Estate · The Kincer Group · AIRES",
  headlineLead: "Let's get you",
  headlineAccent: "moving.",
} as const;

export const CONTACT = {
  phoneDisplay: "(443) 903-2271",
  phoneE164: "+14439032271",
  /** Standard sms: URI so iPhone opens Messages directly to this number. */
  sms: "sms:+14439032271",
  tel: "tel:+14439032271",
  email: "mailto:chase@thekincergroup.com",
  book: "https://thekincergroup.com/consult/",
  contact: "https://thekincergroup.com/contact/",
} as const;

/**
 * Analytics IDs. Scripts inject only when a value is set.
 * Leave blank until Chase pastes the live IDs.
 */
export const META_PIXEL_ID = "";
export const TIKTOK_PIXEL_ID = "";
export const GA4_ID = "";

export type FilterId = "all" | "buy" | "invest" | "agents" | "perks";

export const FILTERS: { id: FilterId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "buy", label: "Buy & Sell" },
  { id: "invest", label: "Invest" },
  { id: "agents", label: "Agents & Coaching" },
  { id: "perks", label: "Perks" },
];

export type ExploreCard = {
  id: string;
  title: string;
  image: string;
  url: string;
  cats: FilterId[];
};

export const EXPLORE: ExploreCard[] = [
  {
    id: "listings",
    title: "Browse Listings",
    image: `${assetBase}media/listings.jpg`,
    url: "https://thekincergroup.com/listings/",
    cats: ["buy"],
  },
  {
    id: "seller-guide",
    title: "Free Seller Guide",
    image: `${assetBase}media/seller-guide.jpg`,
    url: "https://thekincergroup.com/sell/faq/",
    cats: ["buy"],
  },
  {
    id: "buyer-guide",
    title: "Free Buyer Guide",
    image: `${assetBase}media/buyer-guide.jpg`,
    url: "https://thekincergroup.com/buy/faq/",
    cats: ["buy"],
  },
  {
    id: "valuation",
    title: "Home Valuation",
    image: `${assetBase}media/valuation.jpg`,
    url: "https://thekincergroup.com/valuation/",
    cats: ["buy"],
  },
];

export const URLS = {
  consult: "https://thekincergroup.com/consult/",
  reviews: "https://thekincergroup.com/reviews/",
  contact: "https://thekincergroup.com/contact/",
  aires: "https://www.skool.com/ai-for-real-estate-agents-9605",
  superhuman: "https://superhuman.com/refer/qkvg53ir",
  wisprFlow: "https://wisprflow.ai/r/CHASE10683",
} as const;

export const SOCIALS = [
  {
    id: "instagram",
    label: "Instagram",
    url: "https://instagram.com/thekincergroup",
  },
  {
    id: "tiktok",
    label: "TikTok",
    url: "https://tiktok.com/@chasekincer",
  },
  {
    id: "youtube",
    label: "YouTube",
    url: "https://youtube.com/@chasekincer",
  },
  {
    id: "facebook",
    label: "Facebook",
    url: "https://www.facebook.com/thekincergroup",
  },
] as const;

export const FOOTER_LOCKUP = "THE KINCER GROUP · MARYLAND";

export const SEO = {
  title: "Chase Kincer | The Kincer Group & AIRES",
  description:
    "Maryland real estate with The Kincer Group and AI for agents with AIRES. Text, call, book a consultation, or join the community.",
} as const;

export function isLiveHttpUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}
