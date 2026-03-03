'use client'

import { useState } from 'react'

export type FooterProps = {
  onColorSelect?: (color: string) => void
}

const COLORS: { key: string; className: string; label: string }[] = [
  { key: 'yellow-300', className: 'bg-yellow-300', label: 'Yellow' },
  { key: 'red-600', className: 'bg-red-600', label: 'Red' },
  { key: 'violet-400', className: 'bg-violet-400', label: 'Violet' },
  { key: 'green-500', className: 'bg-green-500', label: 'Green' },
  { key: 'orange-400', className: 'bg-orange-400', label: 'Orange' },
  { key: 'sky-500', className: 'bg-sky-500', label: 'Sky' },
]

export default function Footer({ onColorSelect }: FooterProps) {
  const [selected, setSelected] = useState<string | null>(null)

  const handleClick = (key: string) => {
    setSelected(key)
    onColorSelect?.(key)
  }

  return (
    <footer className="w-full flex items-center justify-center py-4">
      <div className="flex gap-4">
        {COLORS.map(c => (
          <button
            key={c.key}
            aria-label={`Choose ${c.label}`}
            title={c.label}
            onClick={() => handleClick(c.key)}
            className={`w-12 h-12 sm:w-14 sm:h-14 rounded-md shadow-md flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-offset-2 ${c.className} ${selected === c.key ? 'ring-4 ring-offset-2 ring-black/40' : ''}`}
          />
        ))}
      </div>
    </footer>
  )
}
