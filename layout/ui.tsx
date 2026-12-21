'use client'

import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ChunkyProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  face?: string
  shade?: string
  size?: 'md' | 'lg' | 'icon'
}

/** The one button style used everywhere: flat colour face, darker edge, presses down. */
export function ChunkyButton({ face = '#ffffff', shade = '#9ca3af', size = 'md', className = '', style, children, ...rest }: ChunkyProps) {
  const sizing =
    size === 'lg' ? 'px-8 py-4 text-[clamp(20px,3.4vmin,30px)] rounded-2xl'
    : size === 'icon' ? 'size-[clamp(44px,6vmin,56px)] rounded-2xl grid place-items-center'
    : 'px-6 py-3 text-[clamp(16px,2.6vmin,22px)] rounded-xl'
  return (
    <button
      type="button"
      className={`chunky cursor-pointer font-black uppercase tracking-wide outline-none focus-visible:ring-4 focus-visible:ring-white/70 ${sizing} ${className}`}
      style={{ background: face, ['--shade' as string]: shade, ...style }}
      {...rest}
    >
      {children}
    </button>
  )
}

/** Full-screen dimmed backdrop with a centred card. */
export function Overlay({ children, label, onBackdrop }: { children: ReactNode; label: string; onBackdrop?: () => void }) {
  return (
    <div role="dialog" aria-modal="true" aria-label={label} className="fixed inset-0 z-[60] grid place-items-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-in fade-in" onClick={onBackdrop} />
      <div className="relative animate-rise">{children}</div>
    </div>
  )
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`w-[min(420px,92vw)] rounded-3xl bg-[var(--color-ink-2)] p-6 text-center ${className}`}
      style={{ boxShadow: '0 10px 0 var(--color-ink-3), 0 30px 60px -20px black' }}
    >
      {children}
    </div>
  )
}
