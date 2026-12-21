'use client'

import { useMemo } from 'react'
import type { BoardProps } from '@/lib/board'
import { COLOR_BY_KEY, type Player } from '@/lib/constants'

type Props = { board: BoardProps }

// Board geometry in SVG units. Ratios match the design tokens at a ~46px cell:
// 4px gap (spacing.xxs) and 6px corners (radius.xs).
const S = 100      // cell
const G = 9        // gap between cells
const R = 13       // corner radius
const STEP = S + G

/** Rect path with its own radius per corner: [top-left, top-right, bottom-right, bottom-left]. */
function rectPath(x: number, y: number, w: number, h: number, [tl, tr, br, bl]: number[]) {
  return `M${x + tl},${y}H${x + w - tr}${tr ? `A${tr},${tr} 0 0 1 ${x + w},${y + tr}` : ''}V${y + h - br}${br ? `A${br},${br} 0 0 1 ${x + w - br},${y + h}` : ''}H${x + bl}${bl ? `A${bl},${bl} 0 0 1 ${x},${y + h - bl}` : ''}V${y + tl}${tl ? `A${tl},${tl} 0 0 1 ${x + tl},${y}` : ''}Z`
}

/**
 * Drawn as one SVG so a territory renders as a single solid shape at any size:
 * owned cells are bridged across the gap to same-owner neighbours (and across
 * the middle of full 2×2 blocks), and only outside corners stay rounded.
 */
export default function GameBoard({ board }: Props) {
  const rows = board.grid.length
  const cols = board.grid[0].length
  const W = cols * STEP - G
  const H = rows * STEP - G

  const owner = useMemo(() => {
    const m = new Map<string, Player>()
    board.p1Cells.forEach(a => m.set(`${a.r},${a.c}`, 'p1'))
    board.p2Cells.forEach(a => m.set(`${a.r},${a.c}`, 'p2'))
    return m
  }, [board])

  const free: React.ReactNode[] = []
  // Each territory is ONE path (all subpaths wound clockwise), so the renderer
  // fills it as a single shape and no anti-aliasing seams appear inside it.
  const territory: Record<Player, string[]> = { p1: [], p2: [] }
  const rect = (x: number, y: number, w: number, h: number) => `M${x},${y}h${w}v${h}h${-w}Z`

  board.grid.forEach((row, r) =>
    row.forEach((key, c) => {
      const id = `${r},${c}`
      const who = owner.get(id)
      const x = c * STEP
      const y = r * STEP
      if (!who) {
        free.push(<path key={id} d={rectPath(x, y, S, S, [R, R, R, R])} fill={COLOR_BY_KEY[key].hex} />)
        return
      }
      const same = (dr: number, dc: number) => owner.get(`${r + dr},${c + dc}`) === who
      const up = same(-1, 0), down = same(1, 0), left = same(0, -1), right = same(0, 1)
      const corner = (a: boolean, b: boolean) => (a || b ? 0 : R)
      const d = territory[who]
      d.push(rectPath(x, y, S, S, [corner(up, left), corner(up, right), corner(down, right), corner(down, left)]))
      if (right) d.push(rect(x + S - 1, y, G + 2, S))
      if (down) d.push(rect(x, y + S - 1, S, G + 2))
      if (right && down && same(1, 1)) d.push(rect(x + S - 1, y + S - 1, G + 2, G + 2))
    })
  )

  // Both territories share the active colour of their owner, so each group is filled once.
  const colorOf = (p: Player) => COLOR_BY_KEY[p === 'p1' ? board.grid[rows - 1][0] : board.grid[0][cols - 1]].hex

  return (
    <div className="grid h-full w-full place-items-center [container-type:size]">
      <div
        className="rounded-lg bg-surface-indigo p-xs shadow-float"
        style={{ width: `min(100cqw, (100cqh - 16px) * ${W / H} + 16px)` }}
      >
        <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img"
          aria-label={`Board: Player 1 owns ${board.p1Cells.length}, Player 2 owns ${board.p2Cells.length} of ${rows * cols} squares`}>
          {free}
          {(['p1', 'p2'] as Player[]).map(p => (
            <path key={p} d={territory[p].join('')} fill={colorOf(p)}
              className={`transition-[fill] duration-300 ${board.activePlayer === p ? 'animate-breathe' : ''}`} />
          ))}
        </svg>
      </div>
    </div>
  )
}
