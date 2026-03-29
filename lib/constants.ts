export type Color = { key: string; className: string; label: string }
export const COLORS: Color[] = [
  { key: 'red-600', className: 'bg-red-600', label: 'Red' },
  { key: 'violet-500', className: 'bg-violet-500', label: 'Violet' },
  { key: 'green-500', className: 'bg-green-500', label: 'Green' },
  { key: 'orange-400', className: 'bg-orange-400', label: 'Orange' },
  { key: 'sky-500', className: 'bg-sky-500', label: 'Sky' },
  { key: 'yellow-300', className: 'bg-yellow-300', label: 'Yellow' },
]

export const BOARD_WIDTH = 8
export const BOARD_HEIGHT = 7