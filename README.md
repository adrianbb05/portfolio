# Adrian Batista portfolio

A one-page portfolio in English, German, and Spanish, built with Next.js 16. The main routes are `/en`, `/de`, and `/es`.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000/en](http://localhost:3000/en).

## Code quality

```bash
npm run format        # Format TypeScript, TSX, and CSS
npm run format:check  # Check formatting without changing files
npm run lint
npx tsc --noEmit
npm run build
```

The formatter settings are in `.prettierrc.json`. Product scope and content requirements are in `docs/implementation-plan.md` and `docs/content-evidence.md`.
