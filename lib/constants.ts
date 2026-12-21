export type Color = { key: string; className: string; label: string; hex: string; shade: string }

// `hex` is the swatch face, `shade` is the darker edge used for the chunky "pressable" look.
export const COLORS: Color[] = [
  { key: 'red-600', className: 'bg-red-600', label: 'Red', hex: '#dc2626', shade: '#991b1b' },
  { key: 'violet-500', className: 'bg-violet-500', label: 'Violet', hex: '#8b5cf6', shade: '#5b21b6' },
  { key: 'green-500', className: 'bg-green-500', label: 'Green', hex: '#22c55e', shade: '#15803d' },
  { key: 'orange-400', className: 'bg-orange-400', label: 'Orange', hex: '#fb923c', shade: '#c2410c' },
  { key: 'sky-500', className: 'bg-sky-500', label: 'Sky', hex: '#0ea5e9', shade: '#0369a1' },
  { key: 'yellow-300', className: 'bg-yellow-300', label: 'Yellow', hex: '#fde047', shade: '#ca8a04' },
]

export const COLOR_BY_KEY: Record<string, Color> = Object.fromEntries(COLORS.map(c => [c.key, c]))

export const BOARD_WIDTH = 8
export const BOARD_HEIGHT = 7

export type Player = 'red' | 'blue'

export const PLAYERS: Record<Player, { name: string; hex: string; deep: string; soft: string }> = {
  red: { name: 'Red', hex: '#ef4444', deep: '#7f1d1d', soft: '#fecaca' },
  blue: { name: 'Blue', hex: '#3b82f6', deep: '#1e3a8a', soft: '#bfdbfe' },
}
