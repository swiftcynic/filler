'use client'

import { useMemo, useState, useEffect } from 'react'

import type { Color } from '../lib/constants'
import { COLORS, BOARD_WIDTH, BOARD_HEIGHT } from '../lib/constants'
import { BoardProps } from '@/lib/board'

export type GameBoardProps = {
  board: BoardProps,
  width?: number,
  height?: number,
}

export default function GameBoard({
    board,
    width = BOARD_WIDTH,
    height = BOARD_HEIGHT,
}: GameBoardProps) {

  // avoid hydration mismatch: render placeholder during SSR and until client mount
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  // map keys to className for quick lookup
  const classMap = useMemo(() => Object.fromEntries(COLORS.map(c => [c.key, c.className])), [])

  const isAllocatedBy = (r: number, c: number, player: 'red' | 'blue') => {
    const arr = player === 'red' ? board.redAllocs : board.blueAllocs
    return arr.some(a => a.r === r && a.c === c)
  }

  if (!mounted || !board) {
    // show a placeholder grid while the board is being generated
    return (
      <div className="w-full flex items-center justify-center py-6">
        <div
          className="inline-grid animate-pulse"
          style={{
            gridTemplateColumns: `repeat(${width}, 64px)`,
            gridAutoRows: '64px',
            gap: 0,
          }}
        >
          {Array.from({ length: height }).flatMap((_, r) =>
            Array.from({ length: width }).map((_, c) => (
              <div
                key={`${r}-${c}`}
                className="bg-gray-300 w-full h-full"
                style={{ boxSizing: 'border-box' }}
              />
            ))
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="w-full flex items-center justify-center py-6">
      {/* fixed-size square grid so each cell is perfectly square */}
      <div
        className="inline-grid"
        style={{
          gridTemplateColumns: `repeat(${width}, 64px)`,
          gridAutoRows: '64px',
          gap: 0,
        }}
      >
        {board.grid.flatMap((row, r) =>
          row.map((cellKey, c) => {
            const byRed = isAllocatedBy(r, c, 'red')
            const byBlue = isAllocatedBy(r, c, 'blue')
            const isActiveAllocated = (board.activePlayer === 'red' && byRed) || (board.activePlayer === 'blue' && byBlue)

            // if placeholder, give a neutral background to avoid mismatch
            const cellClass = classMap[cellKey] ?? 'bg-transparent'

            return (
              <div
                key={`${r}-${c}`}
                className={`${cellClass} w-full h-full relative ${isActiveAllocated ? 'animate-pulse' : ''}`}
                style={{ boxSizing: 'border-box' }}
              />
            )
          })
        )}
      </div>
    </div>
  )
}
