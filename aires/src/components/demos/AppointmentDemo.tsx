import { useEffect, useState } from 'react'
import { DemoFrame } from './DemoChrome'
import { useInView, usePrefersReducedMotion } from './useInView'

const LEADS = [
  ['Dana P.', 'Buyer', 'Last contact 46 days ago'],
  ['Marcus T.', 'Buyer', 'Last contact 62 days ago'],
  ['Priya S.', 'Buyer', 'Under contract'],
  ['Jordan K.', 'Buyer', 'Last contact 38 days ago'],
]

export function AppointmentDemo() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const reduced = usePrefersReducedMotion()
  const [run, setRun] = useState(0)
  const [step, setStep] = useState(reduced ? 7 : 0)
  const [approved, setApproved] = useState(reduced)

  useEffect(() => {
    if (reduced || !inView) return
    let cancelled = false
    const timers: number[] = []
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timers.push(window.setTimeout(resolve, ms))
      })
    async function play() {
      setStep(0)
      setApproved(false)
      await wait(2400)
      setStep(1)
      await wait(1800)
      setStep(2)
      await wait(3200)
      setStep(3)
      await wait(1400)
      setStep(4)
      await wait(1800)
      setStep(5)
      await wait(2200)
      setApproved(true)
      await wait(700)
      setStep(6)
      await wait(2800)
      setStep(7)
      await wait(2500)
      if (!cancelled) setRun((value) => value + 1)
    }
    void play()
    return () => {
      cancelled = true
      timers.forEach((id) => window.clearTimeout(id))
    }
  }, [inView, reduced, run])

  return (
    <div ref={ref}>
      <DemoFrame onReplay={() => setRun((value) => value + 1)}>
        <div className="lofty-demo">
          <div className="lofty-list">
            <div className="lofty-head">
              <strong>Leads</strong>
              <span>Appointment Setter</span>
            </div>
            {step >= 1 ? <p className="lofty-banner">Checking for replies first.</p> : null}
            {LEADS.map(([name, stage, meta]) => (
              <div
                className={`lofty-row ${name === 'Priya S.' && step >= 3 ? 'skipped' : ''} ${name === 'Dana P.' && step >= 2 ? 'open' : ''}`}
                key={name}
              >
                <b>{name}</b>
                <span>{stage}</span>
                <em>{name === 'Jordan K.' && step >= 1 ? 'Replied yesterday' : meta}</em>
                {name === 'Priya S.' && step >= 3 ? <i>Skipped: under contract</i> : null}
              </div>
            ))}
            {step === 0 ? <p className="demo-caption dark">Hundreds of leads in Lofty. Most haven&apos;t heard from you in weeks.</p> : null}
            {step >= 1 ? <p className="demo-caption dark">Jordan replied. Flagged for you first.</p> : null}
            {step >= 3 ? <p className="demo-caption dark">Also skips anyone opted out or working with another agent.</p> : null}
          </div>
          <div className="lofty-record">
            {step < 2 ? (
              <p className="demo-caption dark">Open a quiet lead to see the history.</p>
            ) : (
              <>
                <strong>Dana P.</strong>
                <p>Buyer · Arnold</p>
                <ul>
                  <li>Saved 3 homes in Arnold, 4 bed</li>
                  <li>Opened price drop alert, 12/18</li>
                  <li>Last text from you: 11/14, no reply</li>
                </ul>
                <div className="want-card">What Dana wants: Arnold · 4 bed · bigger yard · spring move</div>
                {step >= 4 ? (
                  <div className="teaser-card">
                    <span>For you only</span>
                    <b>4 bed in Arnold, bigger yard, still active</b>
                    <p>Address and price stay with you. The text just gets a reply.</p>
                  </div>
                ) : null}
                {step >= 5 ? (
                  <div className="draft-box light">
                    <p>Hi Dana, I came across a house in Arnold that made me think of you. Are you still looking, or did you end up finding something?</p>
                    <div className="why-row">
                      <span>Checked by Sales Coach</span>
                      <span>Voice check passed</span>
                    </div>
                    {!approved ? (
                      <div className="approve-row">
                        <button className="mini-btn filled" type="button">Approve</button>
                        <button className="mini-btn" type="button">Edit</button>
                      </div>
                    ) : (
                      <p className="you-tap">You tapped Approve</p>
                    )}
                  </div>
                ) : null}
                {step >= 6 ? (
                  <div className="chat-thread light-thread">
                    <p className="you-tap">Next day</p>
                    <p className="bubble bot">Still looking! What house?</p>
                    <p className="bubble me">She&apos;s still looking. Send the listing and offer two times: Saturday at 11 or Sunday at 2?</p>
                    <p className="bubble bot">Saturday at 11 works.</p>
                  </div>
                ) : null}
                {step >= 7 ? (
                  <div className="cal-card">
                    <b>Buyer consult: Dana P. · Saturday 1/2, 11:00 AM</b>
                    <span>5 min</span>
                    <span>15 min</span>
                    <p>You approve every text. The bot keeps the follow-up going until it&apos;s booked.</p>
                  </div>
                ) : null}
              </>
            )}
          </div>
        </div>
      </DemoFrame>
    </div>
  )
}
