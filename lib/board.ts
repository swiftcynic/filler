import { generateBoard } from "./helper"
import { COLORS, BOARD_WIDTH, BOARD_HEIGHT } from "./constants"


export type BoardProps = {
    activePlayer: 'red' | 'blue',
    redActiveColor: string | null,
    blueActiveColor: string | null,
    redAllocs: { r: number; c: number }[],
    blueAllocs: { r: number; c: number }[],
    grid: string[][]
}

const grid = generateBoard(BOARD_WIDTH, BOARD_HEIGHT, COLORS)

export const BOARD: BoardProps = {
    activePlayer: 'red',
    redActiveColor: grid[BOARD_HEIGHT - 1][0],
    blueActiveColor: grid[0][BOARD_WIDTH - 1],
    redAllocs: [{ r: BOARD_HEIGHT - 1, c: 0 }],
    blueAllocs: [{ r: 0, c: BOARD_WIDTH - 1 }],
    grid: grid,
}