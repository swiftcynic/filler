'use client'

import { Lock } from 'lucide-react'
import type { BoardProps } from '@/lib/board'
import { COLORS, PLAYERS, type Player } from '@/lib/constants'
import Avatar from '@/components/avatar'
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
 * Translucent black on that player's turn so the colour tiles stand out;
 * surface-indigo with faded tiles otherwise.
 */
export default function PlayerPanel({ player, board, locked, onPick, facing = false }: Props) {
  const meta = PLAYERS[player]
  const myTurn = board.activePlayer === player && !locked
  const score = (player === 'p1' ? board.p1Cells : board.p2Cells).length
  const mine = player === 'p1' ? board.p1Color : board.p2Color
  const theirs = player === 'p1' ? board.p2Color : board.p1Color

  return (
    <section
      aria-label={meta.name}
      className={`flex h-full flex-col justify-center gap-sm rounded-lg p-md transition-colors duration-300
        tablet:gap-md tablet:rounded-xl tablet:p-xl
        ${myTurn ? 'bg-ink-dark/50' : 'bg-surface-indigo'}
        ${facing ? 'facing:rotate-180' : ''}`}
    >
      <div className="mx-auto flex w-full max-w-palette items-center gap-sm wide:flex-col wide:items-start">
        <div className="flex min-w-0 flex-1 items-center gap-sm">
          <Avatar player={player} className="size-section" />
          <div className="flex flex-col items-start gap-xxs">
            <span className="font-display text-link uppercase">{meta.name}</span>
            <Badge className={myTurn ? 'bg-ink text-ink-dark' : 'bg-ink/10 text-ink/60'}>
              {myTurn ? 'Your turn' : 'Waiting'}
            </Badge>
          </div>
        </div>
        <span className="font-display text-heading-lg tabular-nums tablet:text-display-lg" aria-label={`${score} squares`}>
          {score}
        </span>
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
