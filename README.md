# Lớp 2 Vui Học

Website học Toán và từ vựng tiếng Anh dành cho học sinh lớp 2. Built with React, TypeScript, and Vite.

## Run locally

```bash
npm ci
npm run dev
```

## Verify and build

```bash
npm test
npm run build
npm run preview
```

The GitHub Actions workflow runs the tests and publishes `dist/` to GitHub Pages on every push to `main`.

## Update content

- Game questions and official answers: `src/games/questions.ts`
- Vietnamese and English interface copy and vocabulary: `src/content.ts`
- Page sections: components under `src/components/`
- Shared layout, colors, and responsive styles: `src/styles.css`

After editing, run `npm test` and `npm run build`, then push the changes to `main`. GitHub Actions will publish the updated site.

## Add another game

1. Add its typed question data in `src/games/` and focused tests alongside the game logic.
2. Add a game ID and localized labels in `src/games/types.ts` and `src/content.ts`.
3. Add a card in `src/components/GameLibrary.tsx` and its gameplay view in `src/components/GameScreen.tsx`.
4. Verify answer retries, scoring, progress, summary, replay, mobile layout, and `npm test` / `npm run build`.

Keep question data separate from presentation, and add tests for the supplied answers before publishing.
