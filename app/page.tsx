'use client'

import { useCallback, useState } from 'react'
import { CircleHelp, Pause, Play, RotateCcw, House } from 'lucide-react'

import GameBoard from '@/layout/board'
import PlayerPanel from '@/layout/player-panel'
import Guide from '@/layout/guide'
import { Card, ChunkyButton, Overlay } from '@/layout/ui'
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

  const pick = (key: string) => {
    if (!board || phase !== 'playing') return
    const { board: next, captured } = applyMove(board, key)
    setBoard(next)
    setLastCaptured(captured)
    if (isGameOver(next)) setPhase('over')
  }

  const closeGuide = useCallback(() => setShowGuide(false), [])

  return (
    <main className="fixed inset-0 overflow-hidden bg-[var(--color-ink)] pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]">
      {board ? (
        <div className="grid h-full w-full grid-rows-[auto_minmax(0,1fr)_auto] wide:grid-cols-[auto_minmax(0,1fr)_auto] wide:grid-rows-1">
          <div className="order-1 wide:order-3 wide:h-full">
            <PlayerPanel player="blue" board={board} locked={phase !== 'playing'} onPick={pick} facing />
          </div>

          <div className="order-2 flex min-h-0 flex-col items-center gap-[clamp(6px,1.4vmin,14px)] px-[clamp(10px,2.4vmin,28px)] py-[clamp(10px,2vmin,24px)]">
            <div className="min-h-0 w-full flex-1">
              <GameBoard board={board} lastCaptured={lastCaptured} />
            </div>
            <div className="flex shrink-0 gap-3">
              <ChunkyButton size="icon" face="#2f3650" shade="#1a1f30" aria-label="Pause" onClick={() => setPhase('paused')} disabled={phase !== 'playing'}>
                <Pause className="size-[45%]" fill="currentColor" strokeWidth={0} />
              </ChunkyButton>
              <ChunkyButton size="icon" face="#2f3650" shade="#1a1f30" aria-label="How to play" onClick={() => setShowGuide(true)}>
                <CircleHelp className="size-[50%]" strokeWidth={2.75} />
              </ChunkyButton>
            </div>
          </div>

          <div className="order-3 wide:order-1 wide:h-full">
            <PlayerPanel player="red" board={board} locked={phase !== 'playing'} onPick={pick} />
          </div>
        </div>
      ) : null}

      {phase === 'menu' && <MainMenu onPlay={newGame} onHelp={() => setShowGuide(true)} />}

      {phase === 'paused' && (
        <Overlay label="Paused" onBackdrop={() => setPhase('playing')}>
          <Card>
            <h2 className="mb-6 text-[clamp(30px,5vmin,44px)] font-black">Paused</h2>
            <div className="flex flex-col gap-4">
              <ChunkyButton size="lg" face="#22c55e" shade="#15803d" onClick={() => setPhase('playing')}>
                <span className="inline-flex items-center gap-3"><Play fill="currentColor" strokeWidth={0} />Resume</span>
              </ChunkyButton>
              <ChunkyButton face="#fde047" shade="#ca8a04" className="text-black" onClick={newGame}>
                <span className="inline-flex items-center gap-2"><RotateCcw strokeWidth={3} />Restart</span>
              </ChunkyButton>
              <ChunkyButton face="#2f3650" shade="#11141f" onClick={() => setShowGuide(true)}>How to play</ChunkyButton>
              <ChunkyButton face="#2f3650" shade="#11141f" onClick={() => { setPhase('menu'); setBoard(null) }}>
                <span className="inline-flex items-center gap-2"><House strokeWidth={3} />Menu</span>
              </ChunkyButton>
            </div>
          </Card>
        </Overlay>
      )}

      {phase === 'over' && board && (
        <GameOver board={board} onRematch={newGame} onMenu={() => { setPhase('menu'); setBoard(null) }} />
      )}

      {showGuide && <Guide onClose={closeGuide} />}
    </main>
  )
}

function MainMenu({ onPlay, onHelp }: { onPlay: () => void; onHelp: () => void }) {
  return (
    <div className="absolute inset-0 grid place-items-center overflow-hidden p-6">
      {/* two team halves, like a table between two players */}
      <div className="absolute inset-0 grid grid-rows-2 wide:grid-cols-2 wide:grid-rows-1">
        <div className="wide:order-2" style={{ background: `linear-gradient(180deg, ${PLAYERS.blue.deep}, var(--color-ink))` }} />
        <div className="wide:order-1" style={{ background: `linear-gradient(0deg, ${PLAYERS.red.deep}, var(--color-ink))` }} />
      </div>
      <div className="relative flex flex-col items-center gap-[clamp(20px,5vmin,48px)] animate-rise">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="./filler.svg" alt="Filler" className="w-[min(78vw,560px)] drop-shadow-[0_8px_0_rgba(0,0,0,0.35)]" />
        <p className="-mt-2 text-[clamp(14px,2.4vmin,20px)] font-extrabold tracking-[0.25em] text-white/60 uppercase">2 players · 1 screen</p>
        <div className="flex w-[min(340px,80vw)] flex-col gap-4">
          <ChunkyButton size="lg" face="#22c55e" shade="#15803d" onClick={onPlay}>
            <span className="inline-flex items-center gap-3"><Play fill="currentColor" strokeWidth={0} />Play</span>
          </ChunkyButton>
          <ChunkyButton face="#2f3650" shade="#11141f" onClick={onHelp}>How to play</ChunkyButton>
        </div>
      </div>
    </div>
  )
}

function GameOver({ board, onRematch, onMenu }: { board: BoardProps; onRematch: () => void; onMenu: () => void }) {
  const winner = winnerOf(board)

  return (
    <div role="dialog" aria-modal="true" aria-label="Game over" className="fixed inset-0 z-[60] grid grid-rows-[1fr_auto_1fr] backdrop-blur-[2px] wide:grid-cols-[1fr_auto_1fr] wide:grid-rows-1">
      <div className="grid wide:order-3"><ResultHalf board={board} winner={winner} player="blue" facing /></div>
      <div className="order-2 flex items-center justify-center gap-4 bg-black/80 p-4 wide:flex-col">
        <ChunkyButton size="lg" face="#22c55e" shade="#15803d" onClick={onRematch}>
          <span className="inline-flex items-center gap-3"><RotateCcw strokeWidth={3} />Rematch</span>
        </ChunkyButton>
        <ChunkyButton size="icon" face="#2f3650" shade="#11141f" aria-label="Menu" onClick={onMenu}>
          <House strokeWidth={3} />
        </ChunkyButton>
      </div>
      <div className="order-3 grid wide:order-1"><ResultHalf board={board} winner={winner} player="red" /></div>
      {winner !== 'tie' && <Confetti />}
    </div>
  )
}

function ResultHalf({ board, winner, player, facing }: { board: BoardProps; winner: Player | 'tie'; player: Player; facing?: boolean }) {
  const meta = PLAYERS[player]
  const score = (player === 'red' ? board.redAllocs : board.blueAllocs).length
  const won = winner === player
  const text = winner === 'tie' ? 'Draw!' : won ? 'You win!' : 'You lose'
  return (
    <div
      className={`grid place-items-center ${facing ? 'facing:rotate-180' : ''}`}
      style={{ background: won ? meta.deep : winner === 'tie' ? `color-mix(in oklab, ${meta.deep} 60%, black)` : 'rgb(10 12 20 / 0.88)' }}
    >
      <div className="flex flex-col items-center animate-rise">
        <span className="text-[clamp(14px,2.4vmin,22px)] font-black tracking-[0.2em] uppercase" style={{ color: meta.soft }}>{meta.name}</span>
        <span className={`text-[clamp(40px,9vmin,96px)] leading-none font-black ${won ? '' : 'text-white/70'}`}>{text}</span>
        <span className="mt-1 text-[clamp(18px,3vmin,28px)] font-extrabold text-white/60 tabular-nums">{score} squares</span>
      </div>
    </div>
  )
}
