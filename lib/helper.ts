import { Color } from './constants'

export function pickRandom<T>(arr: T[]) {
  return arr[Math.floor(Math.random() * arr.length)]
}

export function generateBoard(width: number, height: number, colors: Color[]) {
  const board: string[][] = Array.from({ length: height }, () => Array.from({ length: width }, () => ''))

  for (let r = 0; r < height; r++) {
    for (let c = 0; c < width; c++) {
      const disallowed = new Set<string>()
      if (c > 0) disallowed.add(board[r][c - 1])
      if (r > 0) disallowed.add(board[r - 1][c])
      const allowed = colors.filter(col => !disallowed.has(col.key))
      board[r][c] = (allowed.length > 0 ? pickRandom(allowed) : pickRandom(colors)).key
    }
  }

  // The two starting corners must differ, otherwise both players would share
  // an active colour and only four picks would remain.
  if (board[height - 1][0] === board[0][width - 1]) {
    const avoid = new Set([board[0][width - 2], board[1]?.[width - 1], board[height - 1][0]])
    const options = colors.filter(col => !avoid.has(col.key))
    if (options.length) board[0][width - 1] = pickRandom(options).key
  }

  return board
}
