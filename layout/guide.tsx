'use client'

import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { COLORS, PLAYERS } from '@/lib/constants'
import { Overlay } from './ui'

const STEPS = [
  { title: 'Goal', text: 'Own more squares than your opponent when the board is full.' },
  { title: 'Start', text: 'Red starts bottom-left, Blue starts top-right. Each of you owns one square.' },
  { title: 'Your turn', text: 'Tap a colour on your side. Your whole area turns that colour and swallows every touching square of it.' },
  { title: 'Locked colours', text: 'You can’t pick your own current colour or your opponent’s. They show a lock.' },
  { title: 'Winning', text: 'When every square is taken, the bigger area wins.' },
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
    <Overlay label="How to play" onBackdrop={onClose}>
      <div
        className="relative flex max-h-[86dvh] w-[min(520px,92vw)] flex-col overflow-hidden rounded-3xl bg-[var(--color-ink-2)]"
        style={{ boxShadow: '0 10px 0 var(--color-ink-3), 0 30px 60px -20px black' }}
      >
        <div className="flex items-center justify-between px-6 pt-5 pb-3">
          <h2 className="text-[clamp(24px,4vmin,34px)] font-black">How to play</h2>
          <button ref={closeRef} onClick={onClose} aria-label="Close" className="chunky grid size-11 cursor-pointer place-items-center rounded-xl bg-white/10 outline-none focus-visible:ring-4 focus-visible:ring-white/70">
            <X strokeWidth={3} />
          </button>
        </div>
        <ol className="space-y-3 overflow-y-auto px-6 pb-6">
          {STEPS.map((s, i) => (
            <li key={s.title} className="flex gap-4 rounded-2xl bg-white/5 p-4">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl text-lg font-black text-black" style={{ background: COLORS[i % COLORS.length].hex }}>
                {i + 1}
              </span>
              <div>
                <p className="text-lg font-black">{s.title}</p>
                <p className="text-[15px] leading-snug font-bold text-white/65">{s.text}</p>
              </div>
            </li>
          ))}
          <li className="flex items-center justify-center gap-3 pt-1 text-sm font-bold text-white/50">
            <span className="size-3 rounded-full" style={{ background: PLAYERS.red.hex }} />
            Lay the device flat between you. Each player uses their own side.
            <span className="size-3 rounded-full" style={{ background: PLAYERS.blue.hex }} />
          </li>
        </ol>
      </div>
    </Overlay>
  )
}
