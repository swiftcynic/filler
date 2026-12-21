'use client'

import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { Dialog, IconButton } from './ui'

const STEPS = [
  { title: 'Goal', text: 'Own more squares than your opponent when the board is full.' },
  { title: 'Start', text: 'Player 1 starts bottom-left, Player 2 starts top-right, one square each.' },
  { title: 'Your turn', text: 'Tap a colour on your side. Your area turns that colour and takes every touching square of it.' },
  { title: 'Locked colours', text: 'You can’t pick your own colour or your opponent’s. They show a lock.' },
  { title: 'Win', text: 'When every square is taken, the bigger area wins.' },
]

export default function Guide({ onClose }: { onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <Dialog label="How to play" onDismiss={onClose} className="flex max-h-[calc(100dvh-32px)] flex-col gap-xl short:gap-md">
      <div className="flex items-center justify-between gap-md">
        <h2 className="font-display text-heading-sm uppercase">How to play</h2>
        <IconButton ref={closeRef} label="Close" onClick={onClose} className="bg-canvas">
          <X className="size-lg" strokeWidth={2.5} />
        </IconButton>
      </div>
      <ol className="flex flex-col gap-sm overflow-y-auto">
        {STEPS.map((s, i) => (
          <li key={s.title} className="flex gap-md rounded-lg bg-canvas p-md">
            <span className="grid size-xxl shrink-0 place-items-center rounded-full bg-magenta font-display text-link text-ink">{i + 1}</span>
            <div className="flex flex-col gap-xxs">
              <p className="text-link">{s.title}</p>
              <p className="text-link-sm text-ink/70">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="text-link-sm text-ink/60">Lay the device flat between you. Each player uses their own side.</p>
    </Dialog>
  )
}
