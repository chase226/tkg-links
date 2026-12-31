import { useEffect, useState } from 'react'
import { DemoFrame } from './DemoChrome'
import { useInView, usePrefersReducedMotion } from './useInView'

const DRAFT =
  "Hi Dana! I hope this message finds you well. I'd love to help you on your home buying journey! The property is still available. Please don't hesitate to reach out if you have any questions. Let me know!"
const REWRITE =
  "Hey Dana, yes it's still available. Want to see it? I can do Saturday at 11 or Sunday at 2."

const CHECKS = [
  "Filler: 'I hope this message finds you well'",
  "AI words: 'journey', 'I'd love to'",
  'No reason to reply, no next step',
  "Passive closer: 'Let me know'",
  'Sounds like a template',
]

const PASS = [
  'No filler or AI words',
  'Sounds like you',
  'Asks for one thing',
  'Clear next step',
]

export function SalesCoachDemo() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const reduced = usePrefersReducedMotion()
  const [run, setRun] = useState(0)
  const [step, setStep] = useState(reduced ? 5 : 0)
  const [checks, setChecks] = useState(reduced ? 5 : 0)
  const [passed, setPassed] = useState(reduced ? 4 : 0)
  const [sent, setSent] = useState(reduced)

  useEffect(() => {
    if (reduced) return
    if (!inView) return
    let cancelled = false
    const timers: number[] = []
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timers.push(window.setTimeout(resolve, ms))
      })

    async function play() {
      setStep(0)
      setChecks(0)
      setPassed(0)
      setSent(false)
      await wait(2800)
      if (cancelled) return
      setStep(1)
      await wait(2800)
      setStep(2)
      for (let i = 1; i <= 5; i += 1) {
        if (cancelled) return
        setChecks(i)
        await wait(400)
      }
      await wait(1200)
      setStep(3)
      await wait(3200)
      setStep(4)
      for (let i = 1; i <= 4; i += 1) {
        if (cancelled) return
        setPassed(i)
        await wait(350)
      }
      await wait(900)
      setStep(5)
      await wait(700)
      setSent(true)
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
        <div className="coach-demo">
          <div className="coach-thread">
            <p className="chat-head"><strong>Dana P.</strong></p>
            <p className="bubble bot">Is 4816 Bay Ridge Rd still available?</p>
            {step < 3 ? (
              <div className="draft-box">
                <span>Generic AI draft</span>
                <p>{DRAFT}</p>
              </div>
            ) : (
              <div className="draft-box rewrite">
                <span>Your voice</span>
                <p>{REWRITE}</p>
                {step >= 5 ? <button className="mini-btn filled" type="button">Send</button> : null}
                {sent ? <p className="you-tap">You tapped Send</p> : null}
              </div>
            )}
            {step === 0 ? <p className="demo-caption">Leads can tell when a text was written by a bot.</p> : null}
            {step >= 5 ? <p className="demo-caption">Every draft gets checked against how you really talk before you see it.</p> : null}
          </div>
          <div className="coach-side">
            {step === 0 ? (
              <div className="voice-card">
                <strong>Checking this draft against your voice</strong>
                <p>The rewrite comes back only after the weak lines are marked.</p>
              </div>
            ) : null}
            {step >= 1 ? (
              <div className="voice-card">
                <strong>Learned from 8 of your recent calls</strong>
                <span className="source-chip">Call recordings</span>
                <p>Opens short: Hey Dana,</p>
                <p>Gets to the point in the first line</p>
                <p>Offers two specific times</p>
                <p>No sign-off</p>
                <small>Example voice profile</small>
              </div>
            ) : null}
            {step === 2 ? (
              <div className="check-card">
                <strong>Sales Coach check</strong>
                {CHECKS.slice(0, checks).map((item) => (
                  <p className="bad" key={item}>x {item}</p>
                ))}
                {checks === 5 ? <p>5 things to fix. Would a 20-year agent roll their eyes? Yes.</p> : null}
              </div>
            ) : null}
            {step >= 3 ? (
              <div className="why-row">
                <span>Answers first</span>
                <span>One clear question</span>
                <span>Two specific times</span>
                <em>Text, to set up the showing</em>
              </div>
            ) : null}
            {step >= 4 ? (
              <div className="check-card">
                <strong>Sales Coach check</strong>
                {PASS.slice(0, passed).map((item) => (
                  <p className="good" key={item}>check {item}</p>
                ))}
                {passed === 4 ? <p>Reads like you on a good day.</p> : null}
              </div>
            ) : null}
          </div>
        </div>
      </DemoFrame>
    </div>
  )
}
