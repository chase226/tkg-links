import type { BotId } from '../config/catalog'
import { asset } from '../config/catalog'
import { AppointmentDemo } from './demos/AppointmentDemo'
import { RouteMapDemo } from './demos/RouteMapDemo'
import { SalesCoachDemo } from './demos/SalesCoachDemo'
import { ShowingTimeDemo } from './demos/ShowingTimeDemo'

export function BotStage({ id }: { id: BotId }) {
  if (id === 'buyer-coordinator') return <RouteMapDemo />
  if (id === 'appointment-setter') return <AppointmentDemo />
  if (id === 'sales-coach') return <SalesCoachDemo />
  if (id === 'listing-coordinator') return <ShowingTimeDemo />
  return <ProductShot id={id} />
}

export function ProductShot({ id }: { id: BotId }) {
  if (id === 'chief-of-staff') {
    return (
      <div className="shot-frame">
        <div className="shot-bar">
          <span>Chief of Staff</span>
          <span>8:04 AM</span>
        </div>
        <img className="shot-photo" src={asset('media/bay-ridge-listing.jpg')} alt="4816 Bay Ridge Rd, the listing in this morning brief" />
        <div className="shot-body">
          <p className="shot-kicker">Morning brief</p>
          <strong>3 items need you. The rest can wait.</strong>
          <ol className="shot-rows">
            <li><b>8:30</b><span>ShowingTime feedback still open for 4816 Bay Ridge Rd.</span></li>
            <li><b>11:00</b><span>Buyer asked to see the house again Saturday.</span></li>
            <li><b>Thu</b><span>Inspection window on the pending file closes.</span></li>
          </ol>
          <p className="shot-note">One brief. You pick what to send.</p>
        </div>
      </div>
    )
  }

  if (id === 'transaction-coordinator') {
    return (
      <div className="shot-frame">
        <div className="shot-bar">
          <span>Transaction Coordinator</span>
          <span>Under contract</span>
        </div>
        <img className="shot-photo" src={asset('media/bay-ridge-listing.jpg')} alt="4816 Bay Ridge Rd under contract" />
        <div className="shot-body">
          <p className="shot-kicker">Next 7 days</p>
          <strong>4816 Bay Ridge Rd</strong>
          <ol className="shot-rows">
            <li><b>Thu</b><span>Inspection window closes.</span></li>
            <li><b>Fri</b><span>Financing contingency check-in.</span></li>
            <li><b>Mon</b><span>Title needs the signed addendum.</span></li>
          </ol>
          <p className="shot-note">Dates come from the file, not a guess.</p>
        </div>
      </div>
    )
  }

  if (id === 'dotloop-document-qa') {
    return (
      <div className="shot-frame">
        <div className="shot-bar">
          <span>Dotloop Document QA</span>
          <span>Packet review</span>
        </div>
        <div className="packet">
          <p className="packet-kicker">Purchase agreement · page 4 of 12</p>
          <p>Buyer and seller acknowledge the inspection contingency in paragraph 12.</p>
          <div className="packet-sign">
            <span>Buyer initial</span>
            <b>CK</b>
          </div>
          <div className="packet-sign missing">
            <span>Seller initial</span>
            <b>Missing</b>
          </div>
          <p className="shot-note">Hold the file until the initial is on page 4.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="shot-frame">
      <div className="shot-bar">
        <span>Listing Coordinator</span>
        <span>Seller report</span>
      </div>
      <img className="shot-photo" src={asset('media/bay-ridge-listing.jpg')} alt="4816 Bay Ridge Rd listing" />
      <div className="shot-body">
        <p className="shot-kicker">Seller report</p>
        <strong>4816 Bay Ridge Rd · 6 showings</strong>
        <ul>
          <li>Price came up twice.</li>
          <li>Water view and pier were the comments that repeated.</li>
          <li>Feedback drafted for you to review.</li>
        </ul>
      </div>
    </div>
  )
}
