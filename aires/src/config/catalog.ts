export const skoolCommunityUrl =
  'https://www.skool.com/ai-for-real-estate-agents-9605'

export const prices = {
  bot: 19,
  proMonthly: 49,
  consultationHourly: 125,
  install: 500,
  installJanuary: 1000,
}

export const offers = {
  free: {
    name: 'Free',
    starterBot: 'Chief of Staff',
  },
  pro: {
    name: 'AIRES Pro',
    inclusions: [
      'All 7 bots while you are a member',
      'New bots added every month',
      'Weekly group Q&A call',
      'No 1:1',
    ],
  },
  install: {
    name: 'Install with Chase',
    callMinutes: 90,
    tuneUpDays: 30,
    guarantee:
      'Your bots are running in 7 days, or I keep working with you for free until they are.',
    scarcity: 'Limited install spots per week. Price goes to $1,000 in January.',
    valueStack: [
      { item: 'All 7 bots, yours to keep', value: 133 },
      { item: 'Custom setup to your Lofty, ShowingTime, and Dotloop', value: 750 },
      { item: 'Voice profile build', value: 250 },
      { item: '30-day tune-up', value: 500 },
      { item: 'First month of AIRES Pro', value: 49 },
    ],
  },
}

export function installTotalValue() {
  return offers.install.valueStack.reduce((sum, row) => sum + row.value, 0)
}

/**
 * Paste live links here. Leave a value null until it exists.
 * A null Stripe link opens the "Checkout opening soon" panel.
 * Bot delivery URLs live in deliverables.ts and load only on thank-you pages.
 * Keep those downloads out of this file. The sales bundle is public.
 */
export const checkoutLinks = {
  botPaymentLinkUrl: null as string | null,
  consultationPaymentLinkUrl: null as string | null,
  installPaymentLinkUrl: null as string | null,
}

export type BotId =
  | 'chief-of-staff'
  | 'buyer-coordinator'
  | 'appointment-setter'
  | 'sales-coach'
  | 'transaction-coordinator'
  | 'listing-coordinator'
  | 'dotloop-document-qa'

export type Bot = {
  id: BotId
  name: string
  shortName: string
  job: string
  headline: string
  body: string
  image: string
  stripePaymentLinkUrl: string | null
}

export const bots: Bot[] = [
  {
    id: 'chief-of-staff',
    name: 'Chief of Staff',
    shortName: 'Chief of Staff',
    job: 'Start the day with one brief.',
    headline: 'Start the day with one brief.',
    body: 'It reads the moving pieces and hands you one short list. You decide what happens next.',
    image: 'bots/followup-bot.png',
    stripePaymentLinkUrl: null,
  },
  {
    id: 'buyer-coordinator',
    name: 'Buyer Coordinator',
    shortName: 'Buyer Coord.',
    job: 'Turn showing links into a route.',
    headline: 'Turn showing links into a route.',
    body: 'Send the homes. It orders the stops, checks the drive, and drafts the itinerary for you to send.',
    image: 'bots/showing-bot.svg',
    stripePaymentLinkUrl: null,
  },
  {
    id: 'appointment-setter',
    name: 'Appointment Setter',
    shortName: 'Appointments',
    job: 'Wake up quiet Lofty leads.',
    headline: 'Wake up quiet Lofty leads.',
    body: 'It reads the lead history, skips the ones it should not touch, and drafts a personal text for you to approve.',
    image: 'bots/setter-bot.png',
    stripePaymentLinkUrl: null,
  },
  {
    id: 'sales-coach',
    name: 'Sales Coach',
    shortName: 'Sales Coach',
    job: 'Rewrite the draft so it sounds like you.',
    headline: 'Rewrite the draft so it sounds like you.',
    body: 'It checks the weak spots, then rewrites the text in your voice. You still hit send.',
    image: 'bots/content-bot.png',
    stripePaymentLinkUrl: null,
  },
  {
    id: 'transaction-coordinator',
    name: 'Transaction Coordinator',
    shortName: 'Transactions',
    job: 'Keep the next 7 days in view.',
    headline: 'Keep the next 7 days in view.',
    body: 'Inspection, financing, and title dates stay on one list. Nothing gets pulled from memory.',
    image: 'bots/inbox-bot.png',
    stripePaymentLinkUrl: null,
  },
  {
    id: 'listing-coordinator',
    name: 'Listing Coordinator',
    shortName: 'Listings',
    job: 'Turn showing feedback into a seller report.',
    headline: 'Turn showing feedback into a seller report.',
    body: 'After the showings, it drafts the seller update from what actually came back.',
    image: 'bots/prospecting-bot.png',
    stripePaymentLinkUrl: null,
  },
  {
    id: 'dotloop-document-qa',
    name: 'Dotloop Document QA',
    shortName: 'Dotloop QA',
    job: 'Catch the missing initial before title.',
    headline: 'Catch the missing initial before title.',
    body: 'It reads the packet and flags the page that is not ready. You fix it before it leaves your desk.',
    image: 'bots/inbox-bot.png',
    stripePaymentLinkUrl: null,
  },
]

export const skoolClasses = [
  '5 Grok Bot Ideas That Run Your Back Office',
  'Deal Acceptance Emails',
  'Offer Email to the Listing Agent',
  'Showing Route Planner',
  'MLS Description Writer',
  'Comps With the Math',
  'Listing Appointment Seller Report',
]

export const skoolCourses = [
  { name: 'ChatGPT Skills', image: 'skool/chatgpt-skills.jpg', line: 'Prompts for the daily grind.' },
  { name: 'Claude Skills', image: 'skool/claude-skills.jpg', line: 'Build it one change at a time.' },
  { name: 'Grok Bot', image: 'skool/grok-bot.jpg', line: 'Bots that run your back office.' },
]

export function asset(path: string) {
  return `${import.meta.env.BASE_URL}${path}`
}

export function botById(id: BotId) {
  return bots.find((bot) => bot.id === id) ?? bots[0]
}

export function money(amount: number) {
  return `$${amount.toLocaleString('en-US')}`
}

export function paymentUrlFor(kind: 'bot' | 'consult' | 'install', botId?: BotId) {
  if (kind === 'install') return checkoutLinks.installPaymentLinkUrl
  if (kind === 'consult') return checkoutLinks.consultationPaymentLinkUrl
  const bot = botId ? botById(botId) : null
  return bot?.stripePaymentLinkUrl ?? checkoutLinks.botPaymentLinkUrl
}
