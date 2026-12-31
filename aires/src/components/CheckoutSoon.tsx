import { useEffect } from 'react'
import { skoolCommunityUrl } from '../config/catalog'

export type CheckoutTarget = {
  title: string
  priceLabel: string
  detail: string
  paymentUrl: string | null
}

export function CheckoutSoon({
  target,
  onClose,
}: {
  target: CheckoutTarget
  onClose: () => void
}) {
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  useEffect(() => {
    if (target.paymentUrl) window.location.assign(target.paymentUrl)
  }, [target.paymentUrl])

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-title"
        onClick={(event) => event.stopPropagation()}
      >
        <p className="kicker">Checkout</p>
        <h2 id="checkout-title">{target.title}</h2>
        <p className="modal-price">{target.priceLabel}</p>
        <p>{target.detail}</p>
        {target.paymentUrl ? (
          <p>Opening checkout.</p>
        ) : (
          <p>
            Checkout opening soon. Payment for this offer is not open yet. You
            can join the free community now, and this page will take payment as
            soon as checkout is connected.
          </p>
        )}
        <div className="modal-actions">
          {target.paymentUrl ? (
            <a className="btn ink" href={target.paymentUrl}>
              Continue to checkout
            </a>
          ) : (
            <button className="btn ink" type="button" disabled>
              Checkout opening soon
            </button>
          )}
          <a className="btn line" href={skoolCommunityUrl} target="_blank" rel="noreferrer">
            Join free on Skool
          </a>
          <button className="btn line" type="button" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
