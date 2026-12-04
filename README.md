# $INCIDENT · Jupiter 2011 Incident

The site for $INCIDENT. Vite + React, deployed on Vercel.

- `src/config.ts`: ticker, X link, TikTok video IDs for the evidence locker, crew photo path.
- Contract address: set `VITE_CA` in Vercel's environment variables and redeploy. The buy, DexScreener and copy buttons pick it up.
- Crew photo: add `public/crew.jpg` and it appears in the memorial.
- Link preview: `public/og.png` is a screenshot of `/?og` at 1200×630.

```bash
npm install
npm run dev
```
