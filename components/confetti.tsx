'use client'

import Fireworks from 'react-canvas-confetti/dist/presets/fireworks'
import { COLORS } from '@/lib/constants'

export default function Confetti() {
  return (
    <Fireworks
      autorun={{ speed: 2.5, duration: 2600 }}
      decorateOptions={o => ({ ...o, colors: COLORS.map(c => c.hex) })}
      className="pointer-events-none fixed inset-0 z-[80] h-full w-full"
    />
  )
}
