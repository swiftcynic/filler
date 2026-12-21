'use client'

import { Lock } from 'lucide-react'
import type { BoardProps } from '@/lib/board'
import { COLORS, PLAYERS, type Player } from '@/lib/constants'

type Props = {
  player: Player
  board: BoardProps
  locked: boolean
  onPick: (key: string) => void
  /** Turn the panel to face a player sitting across the table (portrait touch only). */
  facing?: boolean
}

export default function PlayerPanel({ player, board, locked, onPick, facing = false }: Props) {
  const meta = PLAYERS[player]
  const myTurn = board.activePlayer === player && !locked
  const score = (player === 'red' ? board.redAllocs : board.blueAllocs).length
  const mine = player === 'red' ? board.redActiveColor : board.blueActiveColor
  const theirs = player === 'red' ? board.blueActiveColor : board.redActiveColor
  const total = board.grid.length * board.grid[0].length

  return (
    <section
      aria-label={`${meta.name} player`}
      className={`relative flex flex-col items-center justify-center gap-[clamp(8px,2vmin,20px)] px-4 pt-[clamp(12px,2.6vmin,28px)] pb-[calc(clamp(12px,2.6vmin,28px)+6px)]
        wide:h-full wide:w-[clamp(200px,24vw,320px)] wide:px-5
        ${facing ? 'facing:rotate-180' : ''}`}
      style={{
        background: myTurn ? meta.deep : `color-mix(in oklab, ${meta.deep} 40%, var(--color-ink))`,
        transition: 'background 300ms',
      }}
    >
      {/* name · score · turn */}
      <div className="flex w-full max-w-md items-center justify-between gap-3 wide:flex-col wide:gap-1">
        <div className="flex items-center gap-2">
          <span className="block size-3 rounded-full" style={{ background: meta.hex, boxShadow: `0 0 12px ${meta.hex}` }} />
          <span className="text-[clamp(16px,2.6vmin,24px)] font-black uppercase tracking-wider" style={{ color: meta.soft }}>
            {meta.name}
          </span>
        </div>
        <div className="flex items-baseline gap-1 tabular-nums">
          <span className="text-[clamp(34px,7vmin,72px)] leading-none font-black">{score}</span>
          <span className="text-[clamp(13px,2vmin,18px)] font-extrabold text-white/40">/{total}</span>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-[clamp(11px,1.7vmin,15px)] font-black uppercase tracking-wider transition-all duration-300 ${myTurn ? 'opacity-100' : 'opacity-40'}`}
          style={{ background: myTurn ? meta.hex : 'rgb(255 255 255 / 0.08)' }}
        >
          {myTurn ? 'Your turn' : 'Wait'}
        </span>
      </div>

      {/* palette */}
      <div
        className={`grid w-full max-w-md grid-cols-6 gap-[clamp(8px,1.6vmin,14px)] wide:max-w-none wide:grid-cols-3 transition-opacity duration-300 ${myTurn ? 'opacity-100' : 'opacity-35'}`}
      >
        {COLORS.map(c => {
          const blocked = c.key === mine || c.key === theirs
          return (
            <button
              key={c.key}
              type="button"
              aria-label={`Pick ${c.label}${blocked ? ' (unavailable)' : ''}`}
              disabled={!myTurn || blocked}
              onClick={() => onPick(c.key)}
              className={`chunky relative aspect-square w-full rounded-[28%] outline-none focus-visible:ring-4 focus-visible:ring-white/70 disabled:cursor-not-allowed
                ${myTurn && !blocked ? 'cursor-pointer hover:brightness-110' : ''}
                ${blocked ? 'scale-[0.82] !shadow-none' : ''}`}
              style={{
                backgroundColor: c.hex,
                ['--shade' as string]: c.shade,
                opacity: blocked ? 0.28 : 1,
              }}
            >
              {blocked && <Lock className="absolute inset-0 m-auto size-[38%] text-black/70" strokeWidth={3} />}
            </button>
          )
        })}
      </div>
    </section>
  )
}
