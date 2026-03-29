'use client'

type Player = {
  name: string
  score: number
}

export type HeaderProps = {
  players?: Player[]
}

function initials(name: string) {
  return name
    .split(' ')
    .map(n => n[0]?.toUpperCase() || '')
    .slice(0, 2)
    .join('')
}

function avatarColor(name: string) {
  const n = name.toLowerCase()
  if (n.includes('red')) return 'hsl(0 75% 48%)' // red team
  if (n.includes('blue')) return 'hsl(214 85% 50%)' // blue team

  // deterministic pastel color from name
  let hash = 0
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash)
  const h = Math.abs(hash) % 360
  return `hsl(${h} 70% 50%)`
}

export default function Header({ players = [{ name: 'Red Team', score: 0 }, { name: 'Blue Team', score: 0 }] }: HeaderProps) {
  const left = players[0]
  const right = players[1]

  const PlayerBlock = ({ p, alignRight = false }: { p: Player; alignRight?: boolean }) => {
    const lower = p.name.toLowerCase()
    const isRed = lower.includes('red')
    const isBlue = lower.includes('blue')
    // Avatar background: team colors for red/blue, otherwise deterministic color
    const avatarClass = isRed ? 'bg-red-600' : isBlue ? 'bg-sky-500' : ''
    const avatarStyle = !isRed && !isBlue ? { backgroundColor: avatarColor(p.name) } : undefined

    return (
      <div className={`flex items-center gap-4 px-2 ${alignRight ? 'flex-row-reverse text-right' : 'text-left'}`}>
        <div className={`flex flex-col ${alignRight ? 'items-end' : 'items-start'} leading-none`}>
          <span className={isRed ? 'text-red-600 text-4xl text-shadow-white' : isBlue ? 'text-sky-500 text-4xl' : 'text-gray-700 text-4xl'}>{p.name}</span>
          <span className="text-8xl text-white font-extrabold">{p.score.toString().padStart(2, '0')}</span>
        </div>
      </div>
    )
  }

  return (
    <header className="fixed top-0 left-0 right-0 h-[16vh] flex items-center z-50 bg-transparent pointer-events-auto">
        <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            <img src="./filler.svg" alt="Filler logo" className="h-[15vh] w-auto" />
        </div>
        <div className="w-full px-2 flex items-center justify-between">
            {left ? <PlayerBlock p={left} alignRight={false} /> : <div />}
            {right ? <PlayerBlock p={right} alignRight={true} /> : <div />}
        </div>
    </header>
  )
}
