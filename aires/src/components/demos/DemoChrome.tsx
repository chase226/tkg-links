import type { ReactNode } from 'react'

export function ExampleChip() {
  return <span className="example-chip">Example</span>
}

export function DemoFrame({
  children,
  onReplay,
}: {
  children: ReactNode
  onReplay: () => void
}) {
  return (
    <div className="demo-frame">
      <div className="demo-frame-bar">
        <ExampleChip />
        <button className="replay-btn" type="button" onClick={onReplay}>
          Replay
        </button>
      </div>
      {children}
    </div>
  )
}

export function BotBadge() {
  return (
    <span className="bot-badge" aria-hidden="true">
      <span />
    </span>
  )
}
