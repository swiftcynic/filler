import { generateBoard } from './helper'
import { COLORS, BOARD_WIDTH, BOARD_HEIGHT } from './constants'
import type { Player } from './constants'

export type Cell = { r: number; c: number }

export type BoardProps = {
  activePlayer: Player
  redActiveColor: string | null
  blueActiveColor: string | null
  redAllocs: Cell[]
  blueAllocs: Cell[]
  grid: string[][]
}

/** Build a fresh, random board. Red starts bottom-left, Blue starts top-right. */
export function createBoard(width = BOARD_WIDTH, height = BOARD_HEIGHT): BoardProps {
  const grid = generateBoard(width, height, COLORS)
  return {
    activePlayer: 'red',
    redActiveColor: grid[height - 1][0],
    blueActiveColor: grid[0][width - 1],
    redAllocs: [{ r: height - 1, c: 0 }],
    blueAllocs: [{ r: 0, c: width - 1 }],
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
  const mine = [...(player === 'red' ? prev.redAllocs : prev.blueAllocs)]
  const theirs = player === 'red' ? prev.blueAllocs : prev.redAllocs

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
      activePlayer: player === 'red' ? 'blue' : 'red',
      redActiveColor: player === 'red' ? key : prev.redActiveColor,
      blueActiveColor: player === 'blue' ? key : prev.blueActiveColor,
      redAllocs: player === 'red' ? mine : prev.redAllocs,
      blueAllocs: player === 'blue' ? mine : prev.blueAllocs,
    },
  }
}

export function isGameOver(board: BoardProps) {
  const total = board.grid.length * board.grid[0].length
  return board.redAllocs.length + board.blueAllocs.length >= total
}

export function winnerOf(board: BoardProps): Player | 'tie' {
  const r = board.redAllocs.length
  const b = board.blueAllocs.length
  return r > b ? 'red' : b > r ? 'blue' : 'tie'
}
