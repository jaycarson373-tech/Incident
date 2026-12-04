# Jupiter 2011 Incident

A fictional flight archive, built with React and Vite. Run `npm ci` and `npm run dev`. The production build is `npm run build`.

Six clips play through the native video controls. The selected tape loads from public/tapes. The opening teaser is drawn from the first cabin recording.

To replace a tape with a large local download, install FFmpeg (including ffprobe), then run `npm run import:tape -- <TikTok ID> "/path/to/video.mov"`. This writes a web-sized, seekable H.264/AAC MP4 to the matching tape slot and keeps the original download intact.

The crew print comes from the supplied project artwork. The return broadcast is the @lez_az fan image archived by Know Your Meme. The manifest follows the CaseOh survivor cut.

Set `VITE_CA` in Vercel and redeploy to enable the token, chart and address controls. Without an address, the footer links to the project’s X account. The share layout is at `/?og`.

Jupiter imagery: NASA/JPL/Space Science Institute, PIA02873.

The exterior camera restores the keys recording (now indexed as **Keys O Algo**) alongside the original cabin feed. The globe uses the [2015 Hubble OPAL global map](https://svs.gsfc.nasa.gov/12021/), credited to NASA, ESA, A. Simon (GSFC), M. Wong (UC Berkeley) and G. Orton (JPL-Caltech). The plate uses an accelerated rotation for the fictional archive. Its texture and three original brass key illustrations pause offscreen, in a hidden tab, or when reduced motion is enabled.

Flight photographs uses the five supplied JPEGs in a contact sheet below the exterior camera. Each opens uncropped in the photo viewer. The rotating planet’s keys use the face detail from the surface chase still.

The shortwave receiver at `/#receiver` is a fictional tuning puzzle. Three peaks on its spectrum lead to existing cabin, Keys O Algo and return tapes. The range accepts arrow keys, and Seek steps through the same stations on touch. Finding all three opens a departure/return comparison for this visit. The scope is an original procedural SVG. The design pass consulted [21st](https://21st.dev/) and [React Bits](https://reactbits.dev/text-animations/decrypted-text) for reveal interactions. No third-party component code or new media downloads are required.
The project logo is the owner-supplied cabin portrait. The header and tab icon use small derivatives of the square original used for link previews.

Fresh homepage visits open on a viewer warning. After 8.5 visible seconds, a captioned 29-second reel plays muted. Play with sound starts it immediately. Reduced-motion visitors start it manually. Skip, Escape or the end of the recording opens the case. Dismissal lasts for the tab session and direct archive links bypass the opening. The homepage offers a replay. The reel joins the first ten seconds of The black box (“Everything good in here?”) to The case against Joe (“Was it the keys?”). The original recordings remain individually playable.
