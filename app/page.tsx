"use client";

import Image from "next/image";
import { act, use, useEffect, useState } from "react";

import Header from "@/layout/header";
import Footer from "@/layout/footer";
import GameBoard from "@/layout/game";

import { Vortex } from "../components/ui/vortex";

import type { BoardProps } from "@/lib/board";
import { BOARD } from "@/lib/board";
import { COLORS, BOARD_WIDTH, BOARD_HEIGHT } from '@/lib/constants'


export default function Home() {

  const [board, setBoard] = useState<BoardProps>(BOARD);

  const [playerAScore, setPlayerAScore] = useState(1);
  const [playerBScore, setPlayerBScore] = useState(1);

  const handleColorSelect = (color: string) => {
    // Footer sends the human-readable label; map to color key
    const selected = COLORS.find(c => c.label === color)
    if (!selected) {
      console.warn('Unknown color selected:', color)
      return
    }
    const key = selected.key

    // perform collection: find all unowned cells of this color that are adjacent to any allocated cell of the active player
    setBoard(prev => {
      const board = JSON.parse(JSON.stringify(prev)) as BoardProps

      const width = board.grid[0].length
      const height = board.grid.length

      const owned = new Set<string>()
      board.redAllocs.forEach(a => owned.add(`${a.r},${a.c}`))
      board.blueAllocs.forEach(a => owned.add(`${a.r},${a.c}`))

      const player = board.activePlayer
      const playerAllocs = player === 'red' ? board.redAllocs : board.blueAllocs
      const targetAllocs = player === 'red' ? board.redAllocs : board.blueAllocs

      const toAdd: { r: number; c: number }[] = []

      const dirs = [[1,0],[-1,0],[0,1],[0,-1]] as const

      const pushed = new Set<string>()

      for (const a of playerAllocs) {
        for (const [dr, dc] of dirs) {
          const nr = a.r + dr
          const nc = a.c + dc
          if (nr < 0 || nr >= height || nc < 0 || nc >= width) continue
          if (owned.has(`${nr},${nc}`)) continue
          if (board.grid[nr][nc] !== key) continue

          // flood-fill from (nr,nc) to collect contiguous region of same color
          const stack = [[nr,nc]] as [number, number][]
          while (stack.length) {
            const [rr, cc] = stack.pop()!
            const id = `${rr},${cc}`
            if (owned.has(id) || pushed.has(id)) continue
            if (board.grid[rr][cc] !== key) continue
            pushed.add(id)
            toAdd.push({ r: rr, c: cc })
            for (const [dr2, dc2] of dirs) {
              const r2 = rr + dr2
              const c2 = cc + dc2
              if (r2 < 0 || r2 >= height || c2 < 0 || c2 >= width) continue
              if (owned.has(`${r2},${c2}`)) continue
              if (pushed.has(`${r2},${c2}`)) continue
              if (board.grid[r2][c2] === key) stack.push([r2, c2])
            }
          }
        }
      }

      // add collected cells to player's allocs and mark as owned
      for (const cell of toAdd) {
        const id = `${cell.r},${cell.c}`
        if (!owned.has(id)) {
          owned.add(id)
          targetAllocs.push({ r: cell.r, c: cell.c })
        }
      }

      // update active color for player
      if (player === 'red') board.redActiveColor = key
      else board.blueActiveColor = key

      // update scores
      setPlayerAScore(board.redAllocs.length)
      setPlayerBScore(board.blueAllocs.length)

      // set color of collected cells (for visual feedback) - optional, can be derived from allocs but simpler to just set here
      for (const cell of playerAllocs) {
        board.grid[cell.r][cell.c] = key
      }

      // switch active player
      board.activePlayer = board.activePlayer === 'red' ? 'blue' : 'red'
      
      return board
    })

    console.log(`Selected color: ${color} -> ${key}`)
  };

  return (
    <Vortex
      backgroundColor="black"
      rangeY={800}
      particleCount={100}
      baseHue={220}
      baseSpeed={0.01}
      className="flex items-center flex-col justify-center w-screen h-screen"
    >
      <div className="w-full min-h-screen flex items-center justify-center font-sans">
        <main className="flex w-full h-full flex-col items-center justify-center pt-28 pb-20">
          <Header players={[{ name: 'Red Team', score: playerAScore }, { name: 'Blue Team', score: playerBScore }]} />
          <div className="flex-1flex items-center justify-center w-full">
            <GameBoard board={board} />
          </div>

          {/* turn indicator between board and footer */}
          <div className="mt-4 flex items-center justify-center w-full">
            <div
              aria-live="polite"
              className={`px-4 py-2 rounded-full text-4xl ${board.activePlayer === 'red' ? 'text-red-600' : 'text-blue-600'}`}
            >
              {board.activePlayer === 'red' ? "Red's turn" : "Blue's turn"}
            </div>
          </div>

          <Footer board={board} onColorSelect={handleColorSelect} />
        </main>
      </div>
    </Vortex>
  );
}
