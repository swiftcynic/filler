import { Color } from './constants'

export function pickRandom<T>(arr: T[]) {
  return arr[Math.floor(Math.random() * arr.length)]
}

export function generateBoard(width: number, height: number, colors: Color[]) {
  const board: string[][] = Array.from({ length: height }, () => Array.from({ length: width }, () => ''))

  for (let r = 0; r < height; r++) {
    for (let c = 0; c < width; c++) {
      const disallowed = new Set<string>()
      // left neighbor
      if (c > 0) disallowed.add(board[r][c - 1])
      // top neighbor
      if (r > 0) disallowed.add(board[r - 1][c])

      const allowed = colors.filter(col => !disallowed.has(col.key))
      // fallback (shouldn't happen with 6 colors) — allow any
      const choice = allowed.length > 0 ? pickRandom(allowed) : pickRandom(colors)
      board[r][c] = choice.key
    }
  }

  return board
}

export function onColorSelect(color: string) {
  console.log('Selected color:', color)
}