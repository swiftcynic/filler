'use client'

import { useCallback, useState } from 'react'
import { CircleHelp, House, Pause, Play, RotateCcw } from 'lucide-react'

import GameBoard from '@/layout/board'
import PlayerPanel from '@/layout/player-panel'
import Guide from '@/layout/guide'
import { Badge, Button, Dialog, IconButton } from '@/layout/ui'
import Confetti from '@/components/confetti'

import { applyMove, createBoard, isGameOver, winnerOf, type BoardProps, type Cell } from '@/lib/board'
import { PLAYERS, type Player } from '@/lib/constants'

type Phase = 'menu' | 'playing' | 'paused' | 'over'

export default function Home() {
  // The board is random, so it is only created on the client (when Play is pressed).
  const [board, setBoard] = useState<BoardProps | null>(null)
  const [lastCaptured, setLastCaptured] = useState<Cell[]>([])
  const [phase, setPhase] = useState<Phase>('menu')
  const [showGuide, setShowGuide] = useState(false)

  const newGame = useCallback(() => {
    setBoard(createBoard())
    setLastCaptured([])
    setPhase('playing')
  }, [])
  const toMenu = () => { setPhase('menu'); setBoard(null) }
  const closeGuide = useCallback(() => setShowGuide(false), [])

  const pick = (key: string) => {
    if (!board || phase !== 'playing') return
    const { board: next, captured } = applyMove(board, key)
    setBoard(next)
    setLastCaptured(captured)
    if (isGameOver(next)) setPhase('over')
  }

  return (
    <main className="fixed inset-0 overflow-hidden pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]">
      {board && (
        <div className="grid h-full w-full grid-rows-[auto_minmax(0,1fr)_auto] gap-sm p-sm tablet:gap-xl tablet:p-xl
          wide:grid-cols-[minmax(176px,22vw)_minmax(0,1fr)_minmax(176px,22vw)] wide:grid-rows-1 desktop:wide:grid-cols-[320px_minmax(0,1fr)_320px]">
          <div className="order-1 wide:order-3 wide:self-center">
            <PlayerPanel player="blue" board={board} locked={phase !== 'playing'} onPick={pick} facing />
          </div>

          <div className="order-2 flex min-h-0 flex-col items-center gap-sm tablet:gap-md">
            <div className="min-h-0 w-full flex-1">
              <GameBoard board={board} lastCaptured={lastCaptured} />
            </div>
            <div className="flex shrink-0 gap-sm">
              <IconButton label="Pause" onClick={() => setPhase('paused')} disabled={phase !== 'playing'}>
                <Pause className="size-lg" fill="currentColor" strokeWidth={0} />
              </IconButton>
              <IconButton label="How to play" onClick={() => setShowGuide(true)}>
                <CircleHelp className="size-lg" strokeWidth={2.25} />
              </IconButton>
            </div>
          </div>

          <div className="order-3 wide:order-1 wide:self-center">
            <PlayerPanel player="red" board={board} locked={phase !== 'playing'} onPick={pick} />
          </div>
        </div>
      )}

      {phase === 'menu' && <MainMenu onPlay={newGame} onHelp={() => setShowGuide(true)} />}

      {phase === 'paused' && (
        <Dialog label="Paused" onDismiss={() => setPhase('playing')} className="flex flex-col gap-xl text-center short:gap-md">
          <h2 className="font-display text-heading-lg uppercase short:text-heading-sm">Paused</h2>
          <div className="flex flex-col gap-sm">
            <Button variant="primary" className="w-full" icon={<Play className="size-lg" fill="currentColor" strokeWidth={0} />} onClick={() => setPhase('playing')}>Resume</Button>
            <Button variant="ghost-canvas" className="w-full" icon={<RotateCcw className="size-lg" />} onClick={newGame}>Restart</Button>
            <Button variant="ghost-canvas" className="w-full" icon={<CircleHelp className="size-lg" />} onClick={() => setShowGuide(true)}>How to play</Button>
            <Button variant="ghost-canvas" className="w-full" icon={<House className="size-lg" />} onClick={toMenu}>Main menu</Button>
          </div>
        </Dialog>
      )}

      {phase === 'over' && board && <GameOver board={board} onRematch={newGame} onMenu={toMenu} />}

      {showGuide && <Guide onClose={closeGuide} />}
    </main>
  )
}

function MainMenu({ onPlay, onHelp }: { onPlay: () => void; onHelp: () => void }) {
  return (
    <div className="absolute inset-0 grid place-items-center overflow-y-auto p-xl">
      <div className="flex w-full max-w-menu flex-col items-center gap-xxl text-center animate-rise tablet:gap-section short:gap-md">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="./filler.svg" alt="Filler" className="w-full max-w-logo short:max-w-logo-short" />
        <div className="flex flex-col items-center gap-sm">
          <h1 className="font-display text-heading-lg uppercase tablet:text-display-md">Fill the board</h1>
          <p className="text-body-lg text-ink/70 short:text-body">Two players, one screen. Take more squares than your friend.</p>
        </div>
        <div className="flex w-full max-w-actions flex-col gap-sm">
          <Button variant="green" className="w-full" icon={<Play className="size-lg" fill="currentColor" strokeWidth={0} />} onClick={onPlay}>Play</Button>
          <Button variant="ghost" className="w-full" icon={<CircleHelp className="size-lg" />} onClick={onHelp}>How to play</Button>
        </div>
      </div>
    </div>
  )
}

function GameOver({ board, onRematch, onMenu }: { board: BoardProps; onRematch: () => void; onMenu: () => void }) {
  const winner = winnerOf(board)
  return (
    <div role="dialog" aria-modal="true" aria-label="Game over"
      className="fixed inset-0 z-40 grid grid-rows-[1fr_auto_1fr] gap-sm bg-canvas/85 p-sm backdrop-blur-sm tablet:gap-xl tablet:p-xl
        wide:grid-cols-[1fr_auto_1fr] wide:grid-rows-1">
      <div className="grid wide:order-3"><ResultCard board={board} winner={winner} player="blue" facing /></div>
      <div className="order-2 flex items-center justify-center gap-sm wide:flex-col">
        <Button variant="green" icon={<RotateCcw className="size-lg" />} onClick={onRematch}>Rematch</Button>
        <IconButton label="Main menu" onClick={onMenu}><House className="size-lg" /></IconButton>
      </div>
      <div className="order-3 grid wide:order-1"><ResultCard board={board} winner={winner} player="red" /></div>
      {winner !== 'tie' && <Confetti />}
    </div>
  )
}

function ResultCard({ board, winner, player, facing }: { board: BoardProps; winner: Player | 'tie'; player: Player; facing?: boolean }) {
  const meta = PLAYERS[player]
  const score = (player === 'red' ? board.redAllocs : board.blueAllocs).length
  const won = winner === player
  const title = winner === 'tie' ? 'Draw' : won ? 'You win' : 'You lose'
  return (
    <div className={`flex flex-col items-center justify-center gap-sm rounded-lg p-xl text-center animate-rise tablet:rounded-xl tablet:p-xxl
      ${won ? meta.bg : 'bg-surface-indigo'} ${facing ? 'facing:rotate-180' : ''}`}>
      <Badge className="bg-ink-dark/25 font-display uppercase">
        <span className={`size-xs rounded-full ${won ? 'bg-ink' : meta.bg}`} />{meta.name}
      </Badge>
      <p className={`font-display text-heading-lg uppercase tablet:text-display-lg ${won || winner === 'tie' ? '' : 'text-ink/60'}`}>{title}</p>
      <p className="text-body-lg text-ink/80 tabular-nums">{score} squares</p>
    </div>
  )
}
