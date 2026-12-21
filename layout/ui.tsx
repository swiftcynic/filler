'use client'

import type { ComponentPropsWithRef, ReactNode } from 'react'

const focus = 'outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-canvas'
const press = 'transition-[transform,filter,opacity] duration-150 active:scale-[0.97] disabled:opacity-40 disabled:active:scale-100'

type Variant = 'primary' | 'green' | 'ghost' | 'ghost-canvas' | 'white'

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-primary text-ink',
  green: 'bg-green text-ink-dark',          // reserved for the one highest-intent action
  ghost: 'bg-surface-indigo text-ink',
  'ghost-canvas': 'bg-canvas text-ink',     // ghost button placed on a surface-indigo card
  white: 'bg-ink text-ink-dark',
}

type ButtonProps = ComponentPropsWithRef<'button'> & {
  variant?: Variant
  icon?: ReactNode
}

/** Text button: radius sm, padding sm × xl, link-lg type, ≥44px tall. */
export function Button({ variant = 'primary', icon, className = '', children, ...rest }: ButtonProps) {
  return (
    <button
      type="button"
      className={`inline-flex min-h-touch items-center justify-center gap-xs rounded-sm px-xl py-sm text-link-lg hover:brightness-110 ${VARIANTS[variant]} ${focus} ${press} ${className}`}
      {...rest}
    >
      {icon}
      {children}
    </button>
  )
}

/** Round icon button: 44px, radius full. */
export function IconButton({ label, children, className = '', ...rest }: ComponentPropsWithRef<'button'> & { label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`grid size-touch shrink-0 place-items-center rounded-full bg-surface-indigo text-ink hover:brightness-125 ${focus} ${press} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}

/** Pill badge: radius pill, padding xxs × sm, link-sm type. */
export function Badge({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-xxs rounded-pill px-sm py-xxs text-link-sm whitespace-nowrap ${className}`}>
      {children}
    </span>
  )
}

/** Modal dialog: dimmed canvas, surface-indigo card, radius xl, padding xl → xxl. */
export function Dialog({ label, onDismiss, children, className = '' }: { label: string; onDismiss?: () => void; children: ReactNode; className?: string }) {
  return (
    <div role="dialog" aria-modal="true" aria-label={label} className="fixed inset-0 z-50 grid place-items-center overflow-y-auto p-md">
      <div className="absolute inset-0 bg-canvas/80 backdrop-blur-sm animate-in fade-in" onClick={onDismiss} />
      <div className={`relative w-full max-w-dialog rounded-xl bg-surface-indigo p-xl shadow-float animate-rise tablet:p-xxl short:p-xl ${className}`}>
        {children}
      </div>
    </div>
  )
}

export function DisplayTitle({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <h2 className={`font-display uppercase ${className}`}>{children}</h2>
}
