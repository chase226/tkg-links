import { lazy, Suspense, useEffect, useMemo, useState } from 'react'
import { BotStage } from './components/BotStage'
import { CheckoutSoon, type CheckoutTarget } from './components/CheckoutSoon'
import {
  asset,
  bots,
  installTotalValue,
  money,
  offers,
  paymentUrlFor,
  prices,
  skoolClasses,
  skoolCommunityUrl,
  skoolCourses,
  type BotId,
} from './config/catalog'
import { readThankYouProduct } from './thankYouRoute'

const ThankYou = lazy(() => import('./ThankYou'))

const heroRuns: Record<BotId, { when: string; drop: string; steps: [string, string][] }> = {
  'chief-of-staff': {
    when: 'When the morning starts',
    drop: 'You drop in the day',
    steps: [
      ['Reads the open pieces', 'Brief'],
      ['Keeps the short list', '3 items'],
      ['Leaves the rest', 'Later'],
      ['Drafts the morning note', 'Draft'],
      ['You pick what to send', 'You'],
    ],
  },
  'buyer-coordinator': {
    when: 'When showing links come in',
    drop: 'You drop in the homes',
    steps: [
      ['Reads the four links', 'Links'],
      ['Orders the stops', 'Route'],
      ['Checks the drive', 'Traffic'],
      ['Drafts the itinerary', 'Text'],
      ['You send it', 'You'],
    ],
  },
  'appointment-setter': {
    when: 'When a lead goes quiet',
    drop: 'You drop in the lead',
    steps: [
      ['Reads the history', 'Lofty'],
      ['Skips the wrong ones', 'Skip'],
      ['Finds the quiet lead', 'Lead'],
      ['Drafts a personal text', 'Draft'],
      ['You approve the send', 'You'],
    ],
  },
  'sales-coach': {
    when: 'When a draft sounds generic',
    drop: 'You drop in the text',
    steps: [
      ['Reads the draft', 'Draft'],
      ['Marks the weak lines', 'Check'],
      ['Rewrites it in your voice', 'Voice'],
      ['Asks for one next step', 'Ask'],
      ['You hit send', 'You'],
    ],
  },
  'transaction-coordinator': {
    when: 'When a file goes under contract',
    drop: 'You drop in the dates',
    steps: [
      ['Reads the contract dates', 'File'],
      ['Pulls inspection, financing, title', 'Dates'],
      ['Keeps the next 7 days', 'List'],
      ['Flags what is due', 'Due'],
      ['You confirm the dates', 'You'],
    ],
  },
  'listing-coordinator': {
    when: 'When showing feedback comes back',
    drop: 'You drop in the showing',
    steps: [
      ['Reads the showing notes', 'Notes'],
      ['Fills the feedback form', 'Form'],
      ['Waits for your yes', 'Hold'],
      ['Drafts the seller report', 'Report'],
      ['You send the update', 'You'],
    ],
  },
  'dotloop-document-qa': {
    when: 'When a packet is ready to leave',
    drop: 'You drop in the file',
    steps: [
      ['Reads the packet', 'Pages'],
      ['Checks each signature', 'Sign'],
      ['Flags the missing initial', 'Hold'],
      ['Names the page', 'Page 4'],
      ['You fix it before title', 'You'],
    ],
  },
}

const faqs = [
  [
    'What do I get for free?',
    'Join the Skool community free. You get the Chief of Staff starter bot and the free classes. You do not get the full team of 7 bots.',
  ],
  [
    'What is AIRES Pro?',
    `Pro is ${money(prices.proMonthly)} a month, paid through Skool. You get all 7 bots while you are a member, new bots each month, and the weekly group Q&A. There is no 1:1 on Pro.`,
  ],
  [
    'What is Install with Chase?',
    `You pay ${money(prices.install)}, then book a ${offers.install.callMinutes}-minute call. Chase sets the 7 bots up on your tools and your voice. You keep the bots, get a ${offers.install.tuneUpDays}-day tune-up, and the first month of Pro is free. The price goes to ${money(prices.installJanuary)} in January.`,
  ],
  [
    'Do the bots send messages for me?',
    'No. They draft. You read it and you send it. Nothing goes to a client until you approve it.',
  ],
  [
    'What if a bot is not running in a week?',
    offers.install.guarantee,
  ],
  [
    'Can I buy one bot?',
    `Yes. A single bot is ${money(prices.bot)}. You get the Grok Bot template and the Claude version.`,
  ],
]

export default function App() {
  const [thanks, setThanks] = useState(() => readThankYouProduct())
  const [solid, setSolid] = useState(false)
  const [active, setActive] = useState<BotId>('buyer-coordinator')
  const [checkout, setCheckout] = useState<CheckoutTarget | null>(null)
  const [pickedBot, setPickedBot] = useState<BotId>('chief-of-staff')

  useEffect(() => {
    const onRoute = () => setThanks(readThankYouProduct())
    window.addEventListener('hashchange', onRoute)
    window.addEventListener('popstate', onRoute)
    return () => {
      window.removeEventListener('hashchange', onRoute)
      window.removeEventListener('popstate', onRoute)
    }
  }, [])

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const activeBot = useMemo(
    () => bots.find((bot) => bot.id === active) ?? bots[0],
    [active],
  )
  const heroRun = heroRuns[active]

  useEffect(() => {
    if (!window.matchMedia('(max-width: 1080px)').matches) return
    const selected = document.querySelector<HTMLElement>('.job-list .job.on')
    selected?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
  }, [active])

  function chooseBot(id: BotId) {
    setActive(id)
    if (window.matchMedia('(max-width: 1080px)').matches) {
      window.requestAnimationFrame(() => {
        document.getElementById('job-stage')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    }
  }

  if (thanks) {
    return (
      <Suspense fallback={<main className="thanks"><p>Opening your delivery page.</p></main>}>
        <ThankYou product={thanks} />
      </Suspense>
    )
  }

  function openCheckout(target: CheckoutTarget) {
    setCheckout(target)
  }

  return (
    <>
      <header className={solid ? 'nav solid' : 'nav'}>
        <div className="w nav-in">
          <a className="wordmark" href="#top">
            AIRES
          </a>
          <nav className="nav-links" aria-label="Page">
            <a href="#bots">Bots</a>
            <a href="#skool">Skool</a>
            <a href="#plans">Plans</a>
            <a href="#faq">FAQ</a>
          </nav>
          <a className="btn white sm" href={skoolCommunityUrl} target="_blank" rel="noreferrer">
            Join free
          </a>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="w hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">
              <span>New</span> AI team for real estate agents
            </p>
            <h1>
              Hire your first
              <br />
              <em>assistant.</em>
            </h1>
            <p className="lede">
              An <em>AI team</em> that drafts. You send. Seven bots for the work
              between showings.
            </p>
            <p className="lede-price">
              Start free in Skool. Pro is {money(prices.proMonthly)} a month.
              <br />
              Install with Chase is {money(prices.install)}. Goes to{' '}
              {money(prices.installJanuary)} in January.
            </p>
            <div className="hero-actions">
              <a className="btn white" href={skoolCommunityUrl} target="_blank" rel="noreferrer">
                Join free on Skool
              </a>
              <a className="btn glass" href="#plans">
                See the plans
              </a>
            </div>
            <p className="fine">
              Free includes the Chief of Staff starter bot. Pro is paid in Skool.
              Bots draft. You approve every send.
            </p>
          </div>
          <div className="hero-stage">
            <div className="hero-proof">
              <article className="quote-card">
                <img src={asset('media/chase.jpg')} alt="Chase Kincer" />
                <p>
                  Built by Chase Kincer,
                  <br />
                  Maryland agent and team lead
                </p>
              </article>
              <article className="run-card">
                <p className="run-when">{heroRun.when}</p>
                <strong>{heroRun.drop}</strong>
                <ul>
                  {heroRun.steps.map(([label, tag]) => (
                    <li key={label}>
                      <span className="run-check" aria-hidden="true">
                        ✓
                      </span>
                      <span>{label}</span>
                      <em>{tag}</em>
                    </li>
                  ))}
                </ul>
                <p className="run-foot">
                  <span>Example run</span>
                  <em>Ready for you</em>
                </p>
              </article>
            </div>
            <div className="hero-demo">
              <BotStage id={active} />
            </div>
          </div>
        </div>
        <div className="w hero-tabs" role="tablist" aria-label="Bots">
          {bots.map((bot) => (
            <button
              key={bot.id}
              type="button"
              role="tab"
              aria-selected={bot.id === active}
              className={bot.id === active ? 'on' : ''}
              onClick={() => setActive(bot.id)}
            >
              {bot.shortName}
            </button>
          ))}
        </div>
      </section>

      <section className="section" id="how">
        <div className="w">
          <div className="sec-head">
            <div>
              <p className="sec-pill">How it works</p>
              <h2>
                You ask.
                <span>The bot drafts.</span>
              </h2>
            </div>
            <p>
              Each bot has one job. It reads the real task, writes the draft, and
              stops. You stay the person who sends.
            </p>
          </div>
          <div className="steps">
            <article>
              <b>01</b>
              <h3>Give it the job</h3>
              <p>A showing list, a quiet lead, or a seller update.</p>
            </article>
            <article>
              <b>02</b>
              <h3>Read the draft</h3>
              <p>The bot uses your tools and your voice. It does not send.</p>
            </article>
            <article>
              <b>03</b>
              <h3>You hit send</h3>
              <p>If it is right, you send it. If it is not, you change it.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section" id="bots">
        <div className="w">
          <div className="sec-head">
            <div>
              <p className="sec-pill">The bots</p>
              <h2>
                Seven jobs.
                <span>
                  One <em>AI team.</em>
                </span>
              </h2>
            </div>
            <p>
              These are the bots in the offer. Pick one and watch the job. The
              live demos use an example listing, not a client file.
            </p>
          </div>
          <div className="job-layout">
            <div className="job-list">
              {bots.map((bot) => (
                <button
                  key={bot.id}
                  type="button"
                  className={bot.id === active ? 'job on' : 'job'}
                  onClick={() => chooseBot(bot.id)}
                >
                  <b>{bot.name}</b>
                  <span>{bot.job}</span>
                </button>
              ))}
            </div>
            <div className="job-stage" id="job-stage">
              <p className="job-kicker">{activeBot.name}</p>
              <h3>{activeBot.headline}</h3>
              <p>{activeBot.body}</p>
              <BotStage id={active} />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="w">
          <div className="sec-head">
            <div>
              <p className="sec-pill">Skool</p>
              <h2>
                The free community,
                <span>as it actually looks.</span>
              </h2>
            </div>
            <p>Classroom and community screens from the AIRES Skool. The bots use a real listing example.</p>
          </div>
          <div className="shots">
            <figure className="browser">
              <div className="browser-bar">
                <i />
                <i />
                <i />
                <span>skool.com · Classroom</span>
              </div>
              <img src={asset('skool/classroom.png')} alt="AIRES Skool classroom, Episode 7 Seller Report" />
              <figcaption>Episode 7. Listing Appointment Seller Report.</figcaption>
            </figure>
            <figure className="browser">
              <div className="browser-bar">
                <i />
                <i />
                <i />
                <span>skool.com · Community</span>
              </div>
              <img src={asset('skool/community.png')} alt="AIRES Skool community feed" />
              <figcaption>The free community feed.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="w band-grid">
          <img src={asset('media/chase.jpg')} alt="" />
          <blockquote>
            <p>I built these so an agent can hand off the draft and still be the one who sends it.</p>
            <footer>Chase Kincer</footer>
          </blockquote>
        </div>
      </section>

      <section className="section" id="skool">
        <div className="w">
          <div className="sec-head">
            <div>
              <p className="sec-pill">Free classes</p>
              <h2>
                Free classes.
                <span>Start in Skool.</span>
              </h2>
            </div>
            <p>Join free, take the classes, and use the Chief of Staff starter bot.</p>
          </div>
          <div className="courses">
            {skoolCourses.map((course) => (
              <a key={course.name} className="course" href={skoolCommunityUrl} target="_blank" rel="noreferrer">
                <img src={asset(course.image)} alt="" />
                <b>{course.name}</b>
                <span>{course.line}</span>
              </a>
            ))}
          </div>
          <ul className="class-list">
            {skoolClasses.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
          <a className="btn ink" href={skoolCommunityUrl} target="_blank" rel="noreferrer">
            Join the free community
          </a>
        </div>
      </section>

      <section className="section" id="included">
        <div className="w">
          <div className="sec-head">
            <div>
              <p className="sec-pill">What you get</p>
              <h2>
                What you get,
                <span>
                  depending on how <br className="narrow-break" />
                  you start.
                </span>
              </h2>
            </div>
            <p>Free gets you in. Pro keeps the team. Install is Chase setting it up with you.</p>
          </div>
          <div className="gets">
            <article>
              <b>7 bots</b>
              <p>Chief of Staff, Buyer Coordinator, Appointment Setter, Sales Coach, Transaction Coordinator, Listing Coordinator, and Dotloop Document QA.</p>
            </article>
            <article>
              <b>Grok and Claude</b>
              <p>Each paid bot includes a Grok Bot template and a Claude skill.</p>
            </article>
            <article>
              <b>You approve every send</b>
              <p>The bots draft. Nothing goes to a client until you send it.</p>
            </article>
            <article>
              <b>Free Skool classes</b>
              <p>Start with the free community, the classes, and the Chief of Staff starter bot.</p>
            </article>
            <article>
              <b>Pro while you stay</b>
              <p>All 7 bots, new bots each month, and the weekly group Q&A. No 1:1 on Pro.</p>
            </article>
            <article>
              <b>Install with Chase</b>
              <p>A 90-minute setup on your tools and voice, a 30-day tune-up, and the first month of Pro free.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section" id="plans">
        <div className="w">
          <div className="sec-head">
            <div>
              <p className="sec-pill">Plans</p>
              <h2>
                Start free.
                <span>Or have Chase install it.</span>
              </h2>
            </div>
            <p>Free and Pro live in Skool. Install, consults, and single bots are on this page.</p>
          </div>
          <div className="plans">
            <article className="plan">
              <p className="kicker">Do it yourself</p>
              <h3>Free, then Pro</h3>
              <p className="price">
                {money(0)}
                <small>to start</small>
              </p>
              <ul>
                <li>Free Skool community</li>
                <li>Chief of Staff starter bot</li>
                <li>Free classes</li>
                <li>Pro is {money(prices.proMonthly)}/mo in Skool</li>
                <li>All 7 bots, plus new bots monthly</li>
                <li>Weekly group Q&A, no 1:1</li>
              </ul>
              <p className="plan-note">
                <b>Free to start.</b>
                <span>Pro is {money(prices.proMonthly)} a month in Skool and keeps all 7 bots.</span>
              </p>
              <div className="plan-actions">
                <a className="btn ink wide" href={skoolCommunityUrl} target="_blank" rel="noreferrer">
                  Join free on Skool
                </a>
                <a className="btn line wide" href={skoolCommunityUrl} target="_blank" rel="noreferrer">
                  Upgrade to Pro · {money(prices.proMonthly)}/mo
                </a>
              </div>
            </article>
            <article className="plan dark">
              <p className="kicker">Done with you</p>
              <h3>{offers.install.name}</h3>
              <p className="price">
                {money(prices.install)}
                <small>goes to {money(prices.installJanuary)} in January</small>
              </p>
              <p className="save">{money(installTotalValue())} value</p>
              <ul>
                <li>{offers.install.callMinutes}-minute install call</li>
                <li>Custom setup to your tools and your voice</li>
                <li>{offers.install.tuneUpDays}-day tune-up</li>
                <li>Keep the bots forever</li>
                <li>First month of Pro free</li>
              </ul>
              <ul className="stack">
                {offers.install.valueStack.map((row) => (
                  <li key={row.item}>
                    <span>{row.item}</span>
                    <b>{money(row.value)}</b>
                  </li>
                ))}
              </ul>
              <p className="fine-dark">{offers.install.guarantee}</p>
              <p className="fine-dark">{offers.install.scarcity}</p>
              <div className="plan-actions">
                <button
                  className="btn white wide"
                  type="button"
                  onClick={() =>
                    openCheckout({
                      title: offers.install.name,
                      priceLabel: money(prices.install),
                      detail:
                        'Pay first. After checkout you book the 90-minute install.',
                      paymentUrl: paymentUrlFor('install'),
                    })
                  }
                >
                  Install with Chase · {money(prices.install)}
                </button>
              </div>
            </article>
          </div>
          <div className="side-offers">
            <article className="plan">
              <p className="kicker">Advice</p>
              <h3>Consult</h3>
              <p className="price">
                {money(prices.consultationHourly)}
                <small>per hour</small>
              </p>
              <p>A working session. Not the full install.</p>
              <button
                className="btn ink wide"
                type="button"
                onClick={() =>
                  openCheckout({
                    title: 'Consultation',
                    priceLabel: `${money(prices.consultationHourly)}/hr`,
                    detail: 'Pay for the hour, then book the time.',
                    paymentUrl: paymentUrlFor('consult'),
                  })
                }
              >
                Consult · {money(prices.consultationHourly)}/hr
              </button>
            </article>
            <article className="plan">
              <p className="kicker">One bot</p>
              <h3>Single bot</h3>
              <p className="price">
                {money(prices.bot)}
                <small>Grok and Claude</small>
              </p>
              <label className="pick">
                Choose a bot
                <select
                  value={pickedBot}
                  onChange={(event) => setPickedBot(event.target.value as BotId)}
                >
                  {bots.map((bot) => (
                    <option key={bot.id} value={bot.id}>
                      {bot.name}
                    </option>
                  ))}
                </select>
              </label>
              <button
                className="btn ink wide"
                type="button"
                onClick={() => {
                  const bot = bots.find((item) => item.id === pickedBot) ?? bots[0]
                  openCheckout({
                    title: bot.name,
                    priceLabel: money(prices.bot),
                    detail: 'You get the Grok Bot template and the Claude skill.',
                    paymentUrl: paymentUrlFor('bot', bot.id),
                  })
                }}
              >
                Buy this bot · {money(prices.bot)}
              </button>
            </article>
          </div>
        </div>
      </section>

      <section className="section faq" id="faq">
        <div className="w faq-grid">
          <div>
            <p className="sec-pill">FAQ</p>
            <h2>Good to know</h2>
            <p>Questions about the free community, Pro, and the install.</p>
          </div>
          <div>
            {faqs.map(([question, answer], index) => (
              <details key={question} open={index === 0}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="close">
        <div className="w">
          <div className="close-card">
            <h2>
              Hire your first assistant.
              <span>Start free tonight.</span>
            </h2>
            <div className="hero-actions">
              <a className="btn white" href={skoolCommunityUrl} target="_blank" rel="noreferrer">
                Join free on Skool
              </a>
              <a className="btn glass" href="#plans">
                See Install with Chase
              </a>
            </div>
            <p className="giant" aria-hidden="true">
              AIRES
            </p>
          </div>
        </div>
      </section>

      <footer className="foot">
        <div className="w foot-grid">
          <div>
            <b>AIRES</b>
            <p>AI team for real estate agents.</p>
          </div>
          <a href="#bots">Bots</a>
          <a href="#plans">Plans</a>
          <a href={skoolCommunityUrl} target="_blank" rel="noreferrer">
            Skool
          </a>
        </div>
      </footer>

      {checkout ? <CheckoutSoon target={checkout} onClose={() => setCheckout(null)} /> : null}
    </>
  )
}
