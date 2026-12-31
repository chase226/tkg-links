import {
  botById,
  bots,
  money,
  offers,
  prices,
  skoolCommunityUrl,
  type BotId,
} from './config/catalog'
import { bookingUrl, deliverables, type Deliverable } from './config/deliverables'

const botIds = new Set(bots.map((bot) => bot.id))

function DeliveryLinks({ deliverable }: { deliverable: Deliverable }) {
  return (
    <ul className="deliver-list">
      <li>
        <b>Grok Bot template</b>
        {deliverable.grokTemplateUrl ? (
          <a className="btn ink sm" href={deliverable.grokTemplateUrl} target="_blank" rel="noreferrer">
            Open template
          </a>
        ) : (
          <span>arriving by email within 24 hours</span>
        )}
      </li>
      <li>
        <b>Claude skill zip</b>
        {deliverable.claudeZipUrl ? (
          <a className="btn ink sm" href={deliverable.claudeZipUrl} target="_blank" rel="noreferrer">
            Download zip
          </a>
        ) : (
          <span>arriving by email within 24 hours</span>
        )}
      </li>
      {deliverable.setupVideoUrl ? (
        <li>
          <b>Setup video</b>
          <a className="btn ink sm" href={deliverable.setupVideoUrl} target="_blank" rel="noreferrer">
            Watch
          </a>
        </li>
      ) : null}
    </ul>
  )
}

function BookingCard({ title }: { title: string }) {
  return (
    <div className="booking-card">
      <p className="kicker">Calendar</p>
      <h2>{title}</h2>
      <p>Pick a time that works. The booking page opens in a new tab.</p>
      <a className="btn white" href={bookingUrl} target="_blank" rel="noreferrer">
        Book a time
      </a>
    </div>
  )
}

export default function ThankYou({ product }: { product: string }) {
  const bot = botIds.has(product as BotId) ? botById(product as BotId) : null
  const deliverable = bot ? deliverables[bot.id] : null

  return (
    <div className="thanks-shell">
      <header className="thanks-bar">
        <a className="wordmark" href="./">
          AIRES
        </a>
        <a className="btn glass sm" href="./">
          Back to the offer
        </a>
      </header>
    <main className="thanks">

      {product === 'install' ? (
        <>
          <p className="kicker">Install with Chase</p>
          <h1>You are in. Book the install.</h1>
          <p>
            Payment comes first. Next is the {offers.install.callMinutes}-minute
            call. Chase sets the 7 bots up on your tools and your voice. You keep
            the bots, get a {offers.install.tuneUpDays}-day tune-up, and the first
            month of Pro is free.
          </p>
          <p>{offers.install.guarantee}</p>
          <BookingCard title="Book the 90-minute install" />
          <h2>Your 7 bots</h2>
          <div className="deliver-grid">
            {bots.map((item) => (
              <article className="card" key={item.id}>
                <h3>{item.name}</h3>
                <p>{item.job}</p>
                <DeliveryLinks deliverable={deliverables[item.id]} />
              </article>
            ))}
          </div>
        </>
      ) : null}

      {product === 'consult' ? (
        <>
          <p className="kicker">Consultation</p>
          <h1>Book your consult.</h1>
          <p>
            A consult is {money(prices.consultationHourly)} an hour. It is advice,
            not the full install.
          </p>
          <BookingCard title="Book the consult" />
        </>
      ) : null}

      {product === 'pro' ? (
        <>
          <p className="kicker">AIRES Pro</p>
          <h1>Pro is handled in Skool.</h1>
          <p>
            AIRES Pro is {money(prices.proMonthly)} a month, paid through the Skool
            membership. Join or upgrade there to keep all 7 bots while you are a
            member.
          </p>
          <a className="btn ink" href={skoolCommunityUrl} target="_blank" rel="noreferrer">
            Open AIRES on Skool
          </a>
        </>
      ) : null}

      {bot && deliverable ? (
        <>
          <p className="kicker">{bot.name}</p>
          <h1>Your bot is ready to set up.</h1>
          <p>
            This purchase includes the Grok Bot template and the Claude skill.
            Add your name, market, brokerage, and voice, then give it a real task.
          </p>
          <article className="card deliver-card">
            <h2>{bot.name}</h2>
            <p>{bot.job}</p>
            <DeliveryLinks deliverable={deliverable} />
          </article>
        </>
      ) : null}

      {!bot && product !== 'install' && product !== 'consult' && product !== 'pro' ? (
        <>
          <h1>This delivery page is not set up.</h1>
          <p>Go back to the sales page and choose an offer.</p>
        </>
      ) : null}
    </main>
    </div>
  )
}
