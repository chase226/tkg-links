import { useEffect, useRef, useState } from 'react'
import { asset } from '../../config/catalog'
import { DemoFrame } from './DemoChrome'
import { useInView, usePrefersReducedMotion } from './useInView'

const Q2 =
  'Buyers loved the water view and the pier. The kitchen felt dated and they felt the price was high for the updates needed.'
const Q6 =
  'Great setting and private pier. Kitchen and baths would need updating to match the price.'
const AGENT =
  'Just left 4816 Bay Ridge Rd with the buyers. They loved the water view and the pier, kitchen felt dated, price seemed high for the updates. Not writing an offer. Can you leave the feedback?'

function easeInOut(t: number) {
  return t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2
}

function bezier(t: number, a: number, b: number, c: number) {
  const u = 1 - t
  return u * u * a + 2 * u * t * b + t * t * c
}

export function ShowingTimeDemo() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const reduced = usePrefersReducedMotion()
  const phoneRef = useRef<HTMLDivElement | null>(null)
  const scrollRef = useRef<HTMLDivElement | null>(null)
  const cursorRef = useRef<HTMLDivElement | null>(null)
  const cursorPos = useRef({ x: 220, y: 360 })
  const [run, setRun] = useState(0)
  const [phase, setPhase] = useState(reduced ? 'done' : 'lock')
  const [notes, setNotes] = useState<string[]>([])
  const [agentText, setAgentText] = useState('')
  const [botText, setBotText] = useState('')
  const [q1, setQ1] = useState(false)
  const [q2, setQ2] = useState('')
  const [q3, setQ3] = useState(false)
  const [q4, setQ4] = useState(false)
  const [q5, setQ5] = useState(false)
  const [q6, setQ6] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [ask, setAsk] = useState(false)
  const [tapped, setTapped] = useState(false)
  const [clicking, setClicking] = useState(false)
  const [showCursor, setShowCursor] = useState(false)

  useEffect(() => {
    if (reduced) {
      setPhase('done')
      setNotes([
        'ShowingTime: Feedback requested for your showing',
        'ShowingTime: Reminder, feedback still needed',
      ])
      setQ1(true)
      setQ2(Q2)
      setQ3(true)
      setQ4(true)
      setQ5(true)
      setQ6(Q6)
      setSubmitted(true)
      setAsk(true)
      setTapped(true)
      setBotText('Submitted. Logged on the showing.')
      return
    }
    if (!inView) return

    let cancelled = false
    let frame = 0
    const timers: number[] = []
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timers.push(window.setTimeout(resolve, ms))
      })

    const placeCursor = (x: number, y: number) => {
      cursorPos.current = { x, y }
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
      }
    }

    const pointAt = (selector: string) => {
      const phone = phoneRef.current
      const target = phone?.querySelector(selector) as HTMLElement | null
      if (!phone || !target) return cursorPos.current
      const phoneBox = phone.getBoundingClientRect()
      const box = target.getBoundingClientRect()
      return {
        x: box.left - phoneBox.left + Math.min(18, box.width / 2),
        y: box.top - phoneBox.top + box.height / 2,
      }
    }

    const moveCursor = (selector: string) =>
      new Promise<void>((resolve) => {
        const from = { ...cursorPos.current }
        const to = pointAt(selector)
        const ctrl = {
          x: (from.x + to.x) / 2 + (to.x >= from.x ? 28 : -28),
          y: Math.min(from.y, to.y) - 36,
        }
        const started = performance.now()
        const duration = 640
        const tick = (now: number) => {
          if (cancelled) {
            resolve()
            return
          }
          const t = easeInOut(Math.min(1, (now - started) / duration))
          placeCursor(bezier(t, from.x, ctrl.x, to.x), bezier(t, from.y, ctrl.y, to.y))
          if (t < 1) frame = requestAnimationFrame(tick)
          else resolve()
        }
        frame = requestAnimationFrame(tick)
      })

    const clickAt = async (selector: string) => {
      await moveCursor(selector)
      if (cancelled) return
      setClicking(true)
      await wait(160)
      setClicking(false)
      await wait(80)
    }

    const scrollTo = (top: number) =>
      new Promise<void>((resolve) => {
        const node = scrollRef.current
        if (!node) {
          resolve()
          return
        }
        const from = node.scrollTop
        const started = performance.now()
        const duration = 520
        const tick = (now: number) => {
          if (cancelled) {
            resolve()
            return
          }
          const t = easeInOut(Math.min(1, (now - started) / duration))
          node.scrollTop = from + (top - from) * t
          if (t < 1) frame = requestAnimationFrame(tick)
          else resolve()
        }
        frame = requestAnimationFrame(tick)
      })

    const scrollToSelector = (selector: string) => {
      const node = scrollRef.current
      const target = node?.querySelector(selector) as HTMLElement | null
      if (!node || !target) return scrollTo(0)
      const top = target.getBoundingClientRect().top - node.getBoundingClientRect().top + node.scrollTop - 10
      return scrollTo(Math.max(0, top))
    }

    const type = (text: string, set: (value: string) => void) =>
      new Promise<void>((resolve) => {
        let index = 0
        let nextAt = performance.now() + 40
        const tick = (now: number) => {
          if (cancelled) {
            resolve()
            return
          }
          if (now >= nextAt && index < text.length) {
            index += 1
            set(text.slice(0, index))
            const ch = text[index - 1]
            const pause = ch === '.' || ch === ',' ? 78 : ch === ' ' ? 32 : 18 + ((index * 7) % 12)
            nextAt = now + pause
          }
          if (index < text.length) frame = requestAnimationFrame(tick)
          else resolve()
        }
        frame = requestAnimationFrame(tick)
      })

    async function play() {
      setPhase('lock')
      setNotes([])
      setAgentText('')
      setBotText('')
      setQ1(false)
      setQ2('')
      setQ3(false)
      setQ4(false)
      setQ5(false)
      setQ6('')
      setSubmitted(false)
      setAsk(false)
      setTapped(false)
      setClicking(false)
      setShowCursor(false)
      if (scrollRef.current) scrollRef.current.scrollTop = 0
      placeCursor(220, 360)

      const stack = [
        'ShowingTime: Feedback requested for your showing',
        'ShowingTime: Feedback requested for your showing',
        'ShowingTime: Reminder, feedback still needed',
        'ShowingTime: Feedback requested for your showing',
      ]
      for (const note of stack) {
        if (cancelled) return
        setNotes((current) => [...current, note])
        await wait(220)
      }
      await wait(800)
      if (cancelled) return

      setPhase('chat')
      await type(AGENT, setAgentText)
      await wait(360)
      setBotText("On it. Found the ShowingTime feedback request for today's 10:00 showing. Filling it in now.")
      await wait(900)
      if (cancelled) return

      setPhase('form')
      await scrollToSelector('[data-q="q1"]')
      setShowCursor(true)
      await wait(80)
      placeCursor(cursorPos.current.x, cursorPos.current.y)
      await wait(220)
      await clickAt('[data-q="q1"]')
      setQ1(true)
      await wait(220)
      await clickAt('[data-q="q2"]')
      await type(Q2, setQ2)
      await scrollToSelector('[data-q="q3"]')
      await wait(240)
      await clickAt('[data-q="q3"]')
      setQ3(true)
      await wait(180)
      await clickAt('[data-q="q4"]')
      setQ4(true)
      await wait(180)
      await clickAt('[data-q="q5"]')
      setQ5(true)
      await scrollToSelector('[data-q="q6"]')
      await wait(240)
      await clickAt('[data-q="q6"]')
      await type(Q6, setQ6)
      await wait(360)
      if (cancelled) return

      setPhase('approve')
      setAsk(true)
      setBotText('Feedback for 4816 Bay Ridge Rd is filled in. Want me to submit it?')
      await wait(800)
      setTapped(true)
      await wait(420)
      await scrollToSelector('[data-q="submit"]')
      await wait(200)
      await clickAt('[data-q="submit"]')
      setSubmitted(true)
      setBotText('Submitted. Logged on the showing.')
      await wait(1800)
      setShowCursor(false)
      await wait(2200)
      if (!cancelled) setRun((value) => value + 1)
    }

    void play()
    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
      timers.forEach((id) => window.clearTimeout(id))
    }
  }, [inView, reduced, run])

  useEffect(() => {
    if (showCursor) placeNow()
    function placeNow() {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${cursorPos.current.x}px, ${cursorPos.current.y}px, 0)`
      }
    }
  }, [showCursor])

  return (
    <div ref={ref}>
      <DemoFrame onReplay={() => setRun((value) => value + 1)}>
        <div className={`demo-split showing-demo phase-${phase}`}>
          <div className="demo-chat">
            <div className="chat-head">
              <strong>Listing Coordinator</strong>
            </div>
            {phase === 'lock' ? (
              <div className="lock-screen">
                <p className="lock-time">6:42 PM</p>
                <p className="demo-caption">Every showing ends with a feedback request. They pile up by dinner.</p>
                {notes.map((note, index) => (
                  <div className="lock-note" key={`${note}-${index}`}>
                    {note}
                  </div>
                ))}
              </div>
            ) : (
              <div className="chat-thread">
                {agentText ? <p className="bubble me">{agentText}</p> : null}
                {botText ? <p className="bubble bot">{botText}</p> : null}
                {ask && !tapped ? (
                  <div className="approve-row">
                    <button className="mini-btn filled" type="button">
                      Submit it
                    </button>
                    <button className="mini-btn" type="button">
                      Edit
                    </button>
                  </div>
                ) : null}
                {tapped ? <p className="you-tap">You tapped Submit it</p> : null}
                {submitted ? (
                  <p className="demo-caption">
                    One text from you. The form gets filled in your words, and nothing goes out until you say so.
                  </p>
                ) : null}
              </div>
            )}
          </div>

          <div className="phone-wrap" ref={phoneRef}>
            <div className="st-phone">
              <div className="st-status">
                <span>6:43 PM</span>
                <span>LTE 100%</span>
              </div>
              <div className="st-nav">
                <span>‹</span>
                <span>☰</span>
                <strong>Feedback</strong>
                <span>💬</span>
              </div>
              <div className="st-banner">
                <span className="st-bubble">◌</span>
                <div>
                  <div>Sat 1/2</div>
                  <div>10:00 AM - 10:30 AM</div>
                  <div>Showing</div>
                  <strong>Confirmed</strong>
                </div>
              </div>
              <div className={`st-strip ${submitted ? 'done' : ''}`}>
                {submitted ? 'Feedback Submitted' : 'Needs Feedback'}
              </div>
              <div className="st-scroll" ref={scrollRef}>
                <div className="st-listing">
                  <img
                    className="st-photo"
                    src={asset('media/bay-ridge-listing.jpg')}
                    alt="Example waterfront listing photo"
                  />
                  <p className="st-address">4816 Bay Ridge Rd</p>
                  <p className="st-city">ANNAPOLIS, MD 21403</p>
                  <p className="st-statusline">
                    <span>ACTIVE</span> | <a href="#bots">MDAA2184736</a>
                  </p>
                  <p className="st-price">$1,895,000 | 5 Beds | 4 Baths</p>
                </div>
                <div className="st-section">Enter Feedback</div>
                <p className="st-intro">
                  We value your client&apos;s opinion. Please select from the choices below and fill in any additional
                  comments you may have. Thank you very much for your assistance!
                </p>

                <fieldset>
                  <legend>Is your client interested in this listing?</legend>
                  {['Very', 'Somewhat', 'Maybe', 'Not interested'].map((option) => (
                    <label key={option} data-q={option === 'Not interested' ? 'q1' : undefined}>
                      <i className={q1 && option === 'Not interested' ? 'on' : ''} />
                      {option}
                    </label>
                  ))}
                </fieldset>
                <fieldset>
                  <legend>If your client is not interested, please provide reason:</legend>
                  <div className="st-area" data-q="q2">
                    {q2}
                  </div>
                </fieldset>
                <fieldset>
                  <legend>Please rate how this home showed:</legend>
                  {['Excellent', 'Good', 'Fair', 'Poor'].map((option) => (
                    <label key={option} data-q={option === 'Good' ? 'q3' : undefined}>
                      <i className={q3 && option === 'Good' ? 'on' : ''} />
                      {option}
                    </label>
                  ))}
                </fieldset>
                <fieldset>
                  <legend>Your (and your client&apos;s) opinion of the price:</legend>
                  {['Just right', 'Too high', 'Too low'].map((option) => (
                    <label key={option} data-q={option === 'Too high' ? 'q4' : undefined}>
                      <i className={q4 && option === 'Too high' ? 'on' : ''} />
                      {option}
                    </label>
                  ))}
                </fieldset>
                <fieldset>
                  <legend>Please rate this listing compared to others in the area (5=Outstanding; 1=Unfavorable):</legend>
                  {['5 (Outstanding)', '4', '3', '2', '1 (Unfavorable)'].map((option) => (
                    <label key={option} data-q={option === '3' ? 'q5' : undefined}>
                      <i className={q5 && option === '3' ? 'on' : ''} />
                      {option}
                    </label>
                  ))}
                </fieldset>
                <fieldset>
                  <legend>Any additional comments to help the sale of this home:</legend>
                  <div className="st-area" data-q="q6">
                    {q6}
                  </div>
                </fieldset>
                <p className="st-note">Please click &quot;Submit&quot; below to send us your feedback.</p>
                <button className="st-submit" data-q="submit" type="button">
                  Submit Feedback
                </button>
                <div className="st-section st-appt">Appointment Details</div>
                <div className="st-row st-appt">
                  View Original Appointment <span>›</span>
                </div>
              </div>
            </div>
            {showCursor && !reduced ? (
              <div className={`demo-cursor ${clicking ? 'click' : ''}`} ref={cursorRef}>
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                  <path d="M4 3 L4 19 L9 14 L12 21 L15 20 L12 13 L19 13 Z" fill="#111" stroke="#fff" strokeWidth="1.2" />
                </svg>
                <span className="bot-badge">
                  <span />
                </span>
              </div>
            ) : null}
          </div>
        </div>
      </DemoFrame>
    </div>
  )
}
