# Filler

![logo](./public/filler.svg)

A small competitive color-capture game built with Next.js and Tailwind CSS.

Players: Player 1 vs Player 2, each with their own avatar. Each player starts with one allocated block (Player 1 = bottom-left, Player 2 = top-right). On your turn you pick a color from the palette — all orthogonally adjacent cells of that color next to any of your allocated cells are captured (contiguous regions included). Players alternate until the whole board is owned. Highest cell count wins.

## Features

- 8×7 board, new random board every game, no two touching squares share a colour
- Two-player, one-screen play in the style of tabletop party games: lay the device flat and each player uses their own side
- Responsive layout: stacked (Player 2 on top, Player 1 on the bottom) on tall screens, side by side on wide screens; the board always fits
- On touch devices in portrait, Player 2's controls turn 180° to face the player sitting opposite
- Menu, pause (resume, restart, how to play) and a split win/lose screen with confetti
- The board is one SVG, so each player's squares merge into one solid territory with rounded outer corners

## Design system

All colours, spacing (8px base), corner radii, type sizes and the one shadow are tokens in `app/globals.css` (`@theme`). Tailwind's default colour, radius, type and shadow scales are switched off, so the UI can only use those tokens.

- Colours: indigo canvas `#0a0d3a`, raised surface `#1e2353`, Blurple `#5865f2` (main actions, whose-turn highlight), green `#35ed7e` (Play / Rematch only), magenta `#ec48bd` (badges)
- Spacing: `xxs 4 · xs 8 · sm 12 · md 16 · lg 20 · xl 24 · xxl 32 · section 40`
- Radius: cells `xs 6`, buttons and swatches `sm 12`, board frame and phone panels `lg 16`, tablet+ panels and dialogs `xl 40`, badges `pill`, icon buttons `full`
- Type: Hanken Grotesk (display, all caps) and Inter (UI), both self-hosted under SIL OFL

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

Install them explicitly if missing:

```zsh
npm install react-canvas-confetti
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

- `app/page.tsx` — game screen, menu, pause and game-over screens
- `layout/board.tsx` — the board (SVG), sized to fit any space
- `components/avatar.tsx` — Player 1 and Player 2 avatars
- `layout/player-panel.tsx` — each player's score, turn badge and colour palette
- `layout/guide.tsx` — how-to-play sheet
- `layout/ui.tsx` — shared chunky button, overlay and card
- `lib/board.ts` — board creation and the pure `applyMove` game rule
- `components/confetti.tsx` — win celebration

## Notes & Troubleshooting

- Hydration mismatch: the board is generated client-side to avoid SSR/CSR differences. If you see React hydration warnings, ensure any random/Date-based values are only created on the client.

- Fonts on GitHub Pages: If you host under `username.github.io/repo`, use repo-prefixed asset paths (or set `basePath` and `assetPrefix` in `next.config.js`) so fonts and static assets resolve correctly. See `README` notes in this repo for details.

- Confetti not showing: verify `react-canvas-confetti` is installed and the `Confetti` component receives `fire={true}` when the game ends. The canvas is positioned with a high z-index so it appears above the modal.

## Contributing

Open an issue or submit a PR. Keep changes focused and add tests when adding core logic.

## License

This project is provided as-is. Use and modify freely.
