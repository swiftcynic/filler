import { generateBoard } from './helper'
import { COLORS, BOARD_WIDTH, BOARD_HEIGHT } from './constants'
import type { Player } from './constants'

export type Cell = { r: number; c: number }

export type BoardProps = {
  activePlayer: Player
  p1Color: string | null
  p2Color: string | null
  p1Cells: Cell[]
  p2Cells: Cell[]
  grid: string[][]
}

/** Build a fresh, random board. Player 1 starts bottom-left, Player 2 starts top-right. */
export function createBoard(width = BOARD_WIDTH, height = BOARD_HEIGHT): BoardProps {
  const grid = generateBoard(width, height, COLORS)
  return {
    activePlayer: 'p1',
    p1Color: grid[height - 1][0],
    p2Color: grid[0][width - 1],
    p1Cells: [{ r: height - 1, c: 0 }],
    p2Cells: [{ r: 0, c: width - 1 }],
    grid,
  }
}

/**
 * Apply a colour pick for the active player and return the next board (pure).
 * Every unowned cell of `key` that touches the player's territory, plus its
 * contiguous same-colour region, is captured. The player's whole territory is
 * repainted to `key` and the turn passes to the other player.
 */
export function applyMove(prev: BoardProps, key: string): { board: BoardProps; captured: Cell[] } {
  const grid = prev.grid.map(row => [...row])
  const height = grid.length
  const width = grid[0].length
  const player = prev.activePlayer
  const mine = [...(player === 'p1' ? prev.p1Cells : prev.p2Cells)]
  const theirs = player === 'p1' ? prev.p2Cells : prev.p1Cells

  const owned = new Set<string>()
  for (const a of mine) owned.add(`${a.r},${a.c}`)
  for (const a of theirs) owned.add(`${a.r},${a.c}`)

  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]] as const
  const captured: Cell[] = []
  const stack: [number, number][] = []

  for (const a of mine) {
    for (const [dr, dc] of dirs) stack.push([a.r + dr, a.c + dc])
  }
  while (stack.length) {
    const [r, c] = stack.pop()!
    if (r < 0 || r >= height || c < 0 || c >= width) continue
    const id = `${r},${c}`
    if (owned.has(id) || grid[r][c] !== key) continue
    owned.add(id)
    captured.push({ r, c })
    for (const [dr, dc] of dirs) stack.push([r + dr, c + dc])
  }

  mine.push(...captured)
  for (const cell of mine) grid[cell.r][cell.c] = key

  return {
    captured,
    board: {
      grid,
      activePlayer: player === 'p1' ? 'p2' : 'p1',
      p1Color: player === 'p1' ? key : prev.p1Color,
      p2Color: player === 'p2' ? key : prev.p2Color,
      p1Cells: player === 'p1' ? mine : prev.p1Cells,
      p2Cells: player === 'p2' ? mine : prev.p2Cells,
    },
  }
}

export function isGameOver(board: BoardProps) {
  const total = board.grid.length * board.grid[0].length
  return board.p1Cells.length + board.p2Cells.length >= total
}

export function winnerOf(board: BoardProps): Player | 'tie' {
  const r = board.p1Cells.length
  const b = board.p2Cells.length
  return r > b ? 'p1' : b > r ? 'p2' : 'tie'
}
