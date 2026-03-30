'use client'

import { InfoIcon } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export default function Guide() {
  const [open, setOpen] = useState(false)
  const closeRef = useRef<HTMLButtonElement | null>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false)
    }
    if (open) {
      document.addEventListener('keydown', onKey)
      // focus the close button when opened
      setTimeout(() => closeRef.current?.focus(), 0)
    }
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      {/* help button bottom-left */}
      <button
        ref={triggerRef}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className={`fixed left-4 bottom-4 z-50 w-auto h-auto rounded-md bg-black text-white flex items-center justify-center hover:scale-105 active:scale-95 transition-transform`}
        title="How to play"
      >
        <InfoIcon className="w-12 h-12" />
      </button>

      {open && (
        <div className="fixed inset-0 z-70 flex items-center justify-center overflow-scroll">
          <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} />

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="guide-title"
            className="relative z-70 w-[min(720px,92%)] bg-white/90 rounded-lg shadow-xl p-6 mx-4"
          >
            <div className="flex items-start justify-between gap-4">
              <h2 id="guide-title" className="text-6xl">How to play</h2>
              <button
                ref={closeRef}
                onClick={() => {
                  setOpen(false)
                  setTimeout(() => triggerRef.current?.focus(), 0)
                }}
                className="ml-auto text-4xl text-gray-600 hover:text-gray-800"
                aria-label="Close guide"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 text-xl text-gray-700 space-y-3">
              <p className="text-4xl text-black">Objective</p>
              <p>Capture as many cells as possible. The player with the most cells at the end wins.</p>

              <p className="text-4xl text-black">Starting positions</p>
              <p>Red starts at bottom-left. Blue starts at top-right. Both begin with 1 allocated block.</p>

              <p className="text-4xl text-black">Turn</p>
              <p>Each turn the active player selects a color from the palette (buttons at bottom). That color becomes the player's active color.</p>

              <p className="text-4xl text-black">Collection rule</p>
              <p>All cells of the selected color that are adjacent (orthogonally) to any of the active player's allocated cells are collected — contiguous regions are captured as well.</p>

              <p className="text-4xl text-black">Restrictions</p>
              <p>The two active colors (one per player) are disabled in the palette each round — you cannot pick a color currently active for either player.</p>

              <p className="text-4xl text-black">End</p>
              <p>When all cells are allocated the game ends and the player with the most cells wins.</p>

              <p className="text-xl text-gray-500 mt-2">Tip: watch the board — newly collected cells update immediately. Use the Play Again button in the game over modal to restart.</p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
