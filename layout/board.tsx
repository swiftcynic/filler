'use client'

import { useMemo } from 'react'
import type { BoardProps, Cell } from '@/lib/board'
import { COLOR_BY_KEY, type Player } from '@/lib/constants'

type Props = { board: BoardProps; lastCaptured: Cell[] }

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
 * Bridges overlap their cells slightly, so no hairline seams appear between rows.
 */
export default function GameBoard({ board, lastCaptured }: Props) {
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
  const fresh = useMemo(() => new Set(lastCaptured.map(a => `${a.r},${a.c}`)), [lastCaptured])

  const free: React.ReactNode[] = []
  const territory: Record<Player, React.ReactNode[]> = { p1: [], p2: [] }

  board.grid.forEach((row, r) =>
    row.forEach((key, c) => {
      const id = `${r},${c}`
      const who = owner.get(id)
      const fill = COLOR_BY_KEY[key].hex
      const x = c * STEP
      const y = r * STEP
      if (!who) {
        free.push(<path key={id} d={rectPath(x, y, S, S, [R, R, R, R])} fill={fill} />)
        return
      }
      const same = (dr: number, dc: number) => owner.get(`${r + dr},${c + dc}`) === who
      const up = same(-1, 0), down = same(1, 0), left = same(0, -1), right = same(0, 1)
      const corner = (a: boolean, b: boolean) => (a || b ? 0 : R)
      const shapes = [
        <path key="cell" d={rectPath(x, y, S, S, [corner(up, left), corner(up, right), corner(down, right), corner(down, left)])} />,
      ]
      if (right) shapes.push(<rect key="r" x={x + S - 1} y={y} width={G + 2} height={S} />)
      if (down) shapes.push(<rect key="d" x={x} y={y + S - 1} width={S} height={G + 2} />)
      if (right && down && same(1, 1)) shapes.push(<rect key="m" x={x + S - 1} y={y + S - 1} width={G + 2} height={G + 2} />)
      territory[who].push(
        <g key={id} className={fresh.has(id) ? 'animate-in fade-in duration-300' : ''}>{shapes}</g>
      )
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
            <g key={p} fill={colorOf(p)}
              className={`transition-[fill] duration-300 ${board.activePlayer === p ? 'animate-breathe' : ''}`}>
              {territory[p]}
            </g>
          ))}
        </svg>
      </div>
    </div>
  )
}
