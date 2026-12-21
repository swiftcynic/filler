export type Color = { key: string; label: string; hex: string }

// Board colours, drawn from the design palette (plus brand red and yellow so there are six).
export const COLORS: Color[] = [
  { key: 'red', label: 'Red', hex: '#ed4245' },
  { key: 'blurple', label: 'Blurple', hex: '#5865f2' },
  { key: 'magenta', label: 'Magenta', hex: '#ec48bd' },
  { key: 'green', label: 'Green', hex: '#35ed7e' },
  { key: 'cyan', label: 'Cyan', hex: '#00b0f4' },
  { key: 'yellow', label: 'Yellow', hex: '#fee75c' },
]

export const COLOR_BY_KEY: Record<string, Color> = Object.fromEntries(COLORS.map(c => [c.key, c]))

export const BOARD_WIDTH = 8
export const BOARD_HEIGHT = 7

export type Player = 'p1' | 'p2'

export const PLAYERS: Record<Player, { name: string }> = {
  p1: { name: 'Player 1' },
  p2: { name: 'Player 2' },
}
