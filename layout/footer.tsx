'use client'

import { useState, useEffect } from 'react'

import Guide from './guide'

import { COLORS } from '../lib/constants'
import type { BoardProps } from '@/lib/board'

export type FooterProps = {
  board: BoardProps,
  onColorSelect: (label: string) => void,
}

export default function Footer({ board, onColorSelect }: FooterProps) {
  const [selected, setSelected] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleClick = (key: string, label: string) => {
    setSelected(key)
    onColorSelect(label)
  }

  // While server-rendering or before client mount, render a stable placeholder where no buttons are disabled
  if (!mounted || !board) {
    return (
      <footer className="fixed bottom-0 left-0 right-0 w-full flex items-center justify-center py-4 bg-transparent pointer-events-auto">
        <div className="flex gap-4">
          {COLORS.map(c => (
            <button
              key={c.key}
              aria-label={`Choose ${c.label}`}
              title={c.label}
              onClick={() => handleClick(c.key, c.label)}
              className={`w-12 h-12 sm:w-14 sm:h-14 rounded-md shadow-md shrink-0 focus:outline-none focus:ring-2 focus:ring-offset-2 ${c.className} ${selected === c.key ? 'ring-4 ring-offset-2 ring-black/40' : ''}`}
            />
          ))}
        </div>
      </footer>
    )
  }

  // After mount, use the board to determine disabled colors
  return (
    <footer className="fixed bottom-0 left-0 right-0 w-full flex items-center justify-center py-4 bg-transparent pointer-events-auto">
      <div className="flex gap-4">
        {COLORS.map(c => {
          const isDisabled = !![board?.redActiveColor, board?.blueActiveColor].includes(c.key)
          return (
            <button
              key={c.key}
              aria-label={`Choose ${c.label}`}
              title={c.label}
              onClick={() => (isDisabled ? undefined : handleClick(c.key, c.label))}
              disabled={isDisabled}
              className={`w-12 h-12 sm:w-14 sm:h-14 rounded-md shadow-md shrink-0 focus:outline-none focus:ring-2 focus:ring-offset-2 ${c.className} ${selected === c.key ? 'ring-4 ring-offset-2 ring-black/40' : ''} disabled:opacity-50 disabled:scale-60 disabled:cursor-not-allowed`}
            />
          )
        })}
      </div>
    </footer>
  )
}
