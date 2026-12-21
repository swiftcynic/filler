'use client'

import { useMemo } from 'react'
import type { BoardProps, Cell } from '@/lib/board'
import { COLOR_BY_KEY } from '@/lib/constants'

type Props = { board: BoardProps; lastCaptured: Cell[] }

const GUTTER = 2 // half of the 4px (spacing.xxs) gap between cells
const RADIUS = 6 // radius.xs

/**
 * Sizes itself to the largest square-celled board that fits its box.
 * A player's territory is drawn as one shape: the gap closes between cells
 * of the same owner and only the outside corners stay rounded.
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

  const frame = board.activePlayer === 'red' ? 'outline-red' : 'outline-primary'

  return (
    <div className="grid h-full w-full place-items-center [container-type:size]">
      <div
        className={`rounded-lg bg-surface-indigo p-xs shadow-float outline-2 transition-[outline-color] duration-300 ${frame}`}
        style={{ width: `min(100cqw, (100cqh - 16px) * ${cols / rows} + 16px)` }}
      >
        <div role="grid" aria-label="Game board" className="grid w-full"
          style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
          {board.grid.flatMap((row, r) =>
            row.map((key, c) => {
              const id = `${r},${c}`
              const who = owner.get(id)
              const same = (dr: number, dc: number) => who !== undefined && owner.get(`${r + dr},${c + dc}`) === who
              const t = same(-1, 0), b = same(1, 0), l = same(0, -1), rt = same(0, 1)
              const pad = (joined: boolean) => (joined ? 0 : GUTTER)
              const corner = (a: boolean, z: boolean) => (a || z ? 0 : RADIUS)
              const color = COLOR_BY_KEY[key]
              return (
                <div key={id} role="gridcell" aria-label={`${color.label}${who ? `, ${who}` : ''}`}
                  className="aspect-square"
                  style={{ padding: `${pad(t)}px ${pad(rt)}px ${pad(b)}px ${pad(l)}px` }}>
                  <div
                    className={`h-full w-full transition-colors duration-300 ${fresh.has(id) ? 'animate-pop' : ''} ${who && who === board.activePlayer ? 'animate-breathe' : ''}`}
                    style={{
                      backgroundColor: color.hex,
                      borderRadius: `${corner(t, l)}px ${corner(t, rt)}px ${corner(b, rt)}px ${corner(b, l)}px`,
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
