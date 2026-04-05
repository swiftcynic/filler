# Filler

![logo]("https://github.com/swiftcynic/filler/blob/main/public/filler.svg")

A small competitive color-capture game built with Next.js and Tailwind CSS.

Players: Red Team vs Blue Team. Each player starts with one allocated block (Red = bottom-left, Blue = top-right). On your turn you pick a color from the palette — all orthogonally adjacent cells of that color next to any of your allocated cells are captured (contiguous regions included). Players alternate until the whole board is owned. Highest cell count wins.

## Features

- 8×7 board with deterministic random color generation
- No adjacent cells of the same color at board generation
- Two-player capture mechanics with allocation tracking
- Visual, responsive UI using Tailwind CSS
- Confetti celebration using `react-canvas-confetti` when the game ends
- Accessible help modal explaining rules

## Quick demo

- Red starts and is allocated the bottom-left cell.
- Blue starts and is allocated the top-right cell.
- Choose a color from the bottom palette to capture matching adjacent cells.

## Install

Requirements:
- Node 18+ (or the version required by the project)
- npm or yarn

From the project root:

```zsh
npm install
# or
# yarn
```

Ensure the following optional dependencies are installed if you use the features in this repo:

- react-canvas-confetti (used for the celebration)
- scternity-ui (used for the Vortex background in the demo)

Install them explicitly if missing:

```zsh
npm install react-canvas-confetti scternity-ui
```

## Run (development)

```zsh
npm run dev
```

Open http://localhost:3000 to view the game.

## Build (production)

```zsh
npm run build
npm run start
```

## Project structure (important files)

- `app/page.tsx` — main page wiring `Header`, `GameBoard`, and `Footer` together
- `layout/header.tsx` — top header with player avatars & scores
- `layout/game.tsx` — board rendering and allocation visuals
- `layout/footer.tsx` — color palette and selection controls
- `components/confetti.tsx` — react-canvas-confetti wrapper used at game end
- `lib/*` — helper functions, constants, and board generator

## Notes & Troubleshooting

- Hydration mismatch: the board is generated client-side to avoid SSR/CSR differences. If you see React hydration warnings, ensure any random/Date-based values are only created on the client.

- Fonts on GitHub Pages: If you host under `username.github.io/repo`, use repo-prefixed asset paths (or set `basePath` and `assetPrefix` in `next.config.js`) so fonts and static assets resolve correctly. See `README` notes in this repo for details.

- Confetti not showing: verify `react-canvas-confetti` is installed and the `Confetti` component receives `fire={true}` when the game ends. The canvas is positioned with a high z-index so it appears above the modal.

## Contributing

Open an issue or submit a PR. Keep changes focused and add tests when adding core logic.

## License

This project is provided as-is. Use and modify freely.
