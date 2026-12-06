# ORS Story – @UntoldNazara (1080x1920, 30fps, 3652 frames)

Audio: `public/AUD-20261205-WA0000.mp3` (121.73 s)

## Render on GitHub Actions
1. Push this folder to a GitHub repo (branch `main`).
2. Actions tab -> "Render ORS Story" runs automatically (or press "Run workflow").
3. Download `ors-story` artifact -> `out/ors-story.mp4`.

## Render locally
    npm install
    npm run dev      # preview in Remotion Studio
    npm run render   # out/ors-story.mp4

## Tuning
- Scene timings: `src/timing.ts` (SCENE_STARTS, seconds)
- Caption size/position/colours: `src/components/Caption.tsx` (CAP, PALETTE)
- Notebook holes / fold line / watermark: `src/components/Frame.tsx`
- Scenes: `src/scenes/part1.tsx`, `part2.tsx`, `part3.tsx`
