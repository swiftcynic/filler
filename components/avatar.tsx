import type { Player } from '@/lib/constants'

/**
 * Player avatars: two simple characters so players are told apart by face,
 * not by a team colour. Player 1 is a round magenta blob, Player 2 a cyan
 * square buddy. Drawn on a 64-unit grid; size comes from the className.
 */
export default function Avatar({ player, className = '' }: { player: Player; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={`shrink-0 ${className}`}>
      {player === 'p1' ? (
        <>
          <circle cx="32" cy="32" r="32" fill="var(--color-magenta)" />
          <ellipse cx="32" cy="58" rx="20" ry="8" fill="#000" opacity=".12" />
          <circle cx="23" cy="28" r="6.5" fill="#fff" />
          <circle cx="41" cy="28" r="6.5" fill="#fff" />
          <circle cx="24.5" cy="29" r="3.2" fill="#000" />
          <circle cx="42.5" cy="29" r="3.2" fill="#000" />
          <path d="M23 41c5 6 13 6 18 0" stroke="#000" strokeWidth="3.6" strokeLinecap="round" fill="none" />
          <circle cx="15" cy="38" r="3.5" fill="#fff" opacity=".35" />
          <circle cx="49" cy="38" r="3.5" fill="#fff" opacity=".35" />
        </>
      ) : (
        <>
          <rect width="64" height="64" rx="20" fill="var(--color-hyperlink)" />
          <rect x="8" y="52" width="48" height="12" rx="6" fill="#000" opacity=".12" />
          <rect x="17" y="22" width="9" height="12" rx="4.5" fill="#fff" />
          <rect x="38" y="22" width="9" height="12" rx="4.5" fill="#fff" />
          <rect x="19.5" y="26" width="4.5" height="6.5" rx="2.25" fill="#000" />
          <rect x="40.5" y="26" width="4.5" height="6.5" rx="2.25" fill="#000" />
          <path d="M24 42h16a8 8 0 0 1-16 0z" fill="#000" />
          <path d="M14 15l9 3M50 15l-9 3" stroke="#000" strokeWidth="3.2" strokeLinecap="round" />
        </>
      )}
    </svg>
  )
}
