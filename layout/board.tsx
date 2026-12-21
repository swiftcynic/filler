'use client'

import { useMemo } from 'react'
import type { BoardProps, Cell } from '@/lib/board'
import { COLOR_BY_KEY, PLAYERS } from '@/lib/constants'

type Props = {
  board: BoardProps
  lastCaptured: Cell[]
}

/**
 * The board always fits its box: the wrapper is a size container and the grid
 * takes the largest width that keeps cells square in both directions.
 * Owned cells lose their gap and rounding, so each territory reads as one blob.
 */
export default function GameBoard({ board, lastCaptured }: Props) {
  const rows = board.grid.length
  const cols = board.grid[0].length

  const owner = useMemo(() => {
    const m = new Map<string, 'red' | 'blue'>()
    board.redAllocs.forEach(a => m.set(`${a.r},${a.c}`, 'red'))
    board.blueAllocs.forEach(a => m.set(`${a.r},${a.c}`, 'blue'))
    return m
  }, [board])

  const fresh = useMemo(() => new Set(lastCaptured.map(a => `${a.r},${a.c}`)), [lastCaptured])
  const turn = PLAYERS[board.activePlayer]

  return (
    <div className="relative grid h-full w-full place-items-center [container-type:size]">
      <div
        className="rounded-[clamp(10px,3cqmin,22px)] p-[clamp(6px,1.6cqmin,14px)] transition-[box-shadow] duration-300"
        style={{
          width: `min(100cqw, 100cqh * ${cols / rows})`,
          background: 'var(--color-ink-2)',
          boxShadow: `0 0 0 3px ${turn.hex}, 0 10px 0 var(--color-ink-3), 0 0 40px -6px ${turn.hex}99`,
        }}
      >
        <div
          role="grid"
          aria-label="Game board"
          className="grid w-full"
          style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, aspectRatio: `${cols} / ${rows}` }}
        >
          {board.grid.flatMap((row, r) =>
            row.map((key, c) => {
              const id = `${r},${c}`
              const who = owner.get(id)
              const color = COLOR_BY_KEY[key]
              const isActive = who === board.activePlayer
              return (
                <div key={id} role="gridcell" aria-label={`${color?.label ?? ''}${who ? `, ${who}` : ''}`}
                  className="aspect-square transition-[padding] duration-300"
                  style={{ padding: who ? 0 : '5%' }}
                >
                  <div
                    className={`h-full w-full transition-[background-color,border-radius] duration-300 ${fresh.has(id) ? 'animate-pop' : ''} ${isActive ? 'animate-breathe' : ''}`}
                    style={{
                      backgroundColor: color?.hex,
                      borderRadius: who ? 0 : '22%',
                      boxShadow: who ? 'none' : `inset 0 -4px 0 ${color?.shade}55`,
                    }}
                  />
                </div>
              )
            })
          )}
        </div>
      </div>
    </div>
  )
}
