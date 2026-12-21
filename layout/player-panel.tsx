'use client'

import { Lock } from 'lucide-react'
import type { BoardProps } from '@/lib/board'
import { COLORS, PLAYERS, type Player } from '@/lib/constants'
import { Badge } from './ui'

type Props = {
  player: Player
  board: BoardProps
  locked: boolean
  onPick: (key: string) => void
  /** Turn to face a player across the table (portrait touch only). */
  facing?: boolean
}

/**
 * Card: radius lg / padding md on phones, radius xl / padding xl from tablet.
 * Filled with the player's colour on their turn, surface-indigo otherwise.
 */
export default function PlayerPanel({ player, board, locked, onPick, facing = false }: Props) {
  const meta = PLAYERS[player]
  const myTurn = board.activePlayer === player && !locked
  const score = (player === 'red' ? board.redAllocs : board.blueAllocs).length
  const mine = player === 'red' ? board.redActiveColor : board.blueActiveColor
  const theirs = player === 'red' ? board.blueActiveColor : board.redActiveColor

  return (
    <section
      aria-label={`${meta.name} player`}
      className={`flex h-full flex-col justify-center gap-sm rounded-lg p-md transition-colors duration-300
        tablet:gap-md tablet:rounded-xl tablet:p-xl
        ${myTurn ? meta.bg : 'bg-surface-indigo'}
        ${facing ? 'facing:rotate-180' : ''}`}
    >
      <div className="mx-auto flex w-full max-w-palette items-center justify-between gap-sm wide:flex-col wide:items-start wide:gap-xs">
        <Badge className="bg-ink-dark/25 font-display uppercase">
          <span className={`size-xs rounded-full ${myTurn ? 'bg-ink' : meta.bg}`} />
          {meta.name}
        </Badge>
        <span className="font-display text-heading-lg tabular-nums tablet:text-display-lg" aria-label={`${score} squares`}>
          {score}
        </span>
        <Badge className={myTurn ? 'bg-ink text-ink-dark' : 'bg-ink/10 text-ink/60'}>
          {myTurn ? 'Your turn' : 'Waiting'}
        </Badge>
      </div>

      <div className={`mx-auto grid w-full max-w-palette grid-cols-6 gap-xs wide:grid-cols-3 tablet:gap-sm transition-opacity duration-300 ${myTurn ? '' : 'opacity-40'}`}>
        {COLORS.map(c => {
          const blocked = c.key === mine || c.key === theirs
          return (
            <button
              key={c.key}
              type="button"
              aria-label={`Pick ${c.label}${blocked ? ' (unavailable)' : ''}`}
              disabled={!myTurn || blocked}
              onClick={() => onPick(c.key)}
              className="relative grid aspect-square w-full place-items-center rounded-sm outline-none transition-[transform,opacity] duration-150
                enabled:hover:brightness-110 active:scale-[0.94] focus-visible:ring-2 focus-visible:ring-ink disabled:active:scale-100"
              style={{ backgroundColor: c.hex, opacity: blocked ? 0.3 : 1 }}
            >
              {blocked && <Lock aria-hidden className="size-1/3 text-ink-dark" strokeWidth={2.5} />}
            </button>
          )
        })}
      </div>
    </section>
  )
}
