# Jupiter 2011 Incident

A fictional flight archive, built with React and Vite. Run `npm ci` and `npm run dev`. The production build is `npm run build`.

The nine clips are served from `public/tapes/<TikTok ID>.mp4` in the native video player. Only the selected tape loads. Titles, handles, IDs and notes live in `src/config.ts`. The creator credit below the player links to the original post.

To replace a tape with a large local download, install FFmpeg (including ffprobe), then run `npm run import:tape -- <TikTok ID> "/path/to/video.mov"`. This writes a web-sized, seekable H.264/AAC MP4 to the matching tape slot and keeps the original download intact.

The crew print comes from the supplied project artwork. The return broadcast is the @lez_az fan image archived by Know Your Meme. The manifest follows the CaseOh survivor cut.

Set `VITE_CA` in Vercel and redeploy to enable the token, chart and address controls. Without an address, the footer links to the project’s X account. The share layout is at `/?og`.
