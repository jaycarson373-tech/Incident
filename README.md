# Jupiter 2011 Incident

A fictional flight archive, built with React and Vite. Run `npm ci` and `npm run dev`. The production build is `npm run build`.

Six chapters play inline as the visitor scrolls. Each has a fixed title and one line of context. The active clip attempts sound-on playback and falls back to muted playback if the browser requires interaction. Background music pauses during clip playback, including muted clips. Auto-next is opt-in and moves to the following chapter once the current clip finishes. The default scroll mode leaves the reader in place. Recordings load from public/tapes.

To replace a tape with a large local download, install FFmpeg (including ffprobe), then run `npm run import:tape -- <TikTok ID> "/path/to/video.mov"`. This writes a web-sized, seekable H.264/AAC MP4 to the matching tape slot and keeps the original download intact.

The crew print comes from the supplied project artwork. The return broadcast is the @lez_az fan image archived by Know Your Meme. The manifest follows the CaseOh survivor cut.

Set `VITE_CA` in Vercel and redeploy to enable the token, chart and address controls. The footer shows the pending address and links to the platforms until a mint is configured. Set VITE_X_URL to the replacement X profile and redeploy. The share layout is at `/?og`.

Jupiter imagery: NASA/JPL/Space Science Institute, PIA02873.

The exterior camera restores the keys recording (now indexed as **Keys O Algo**) alongside the original cabin feed. Play tape on the exterior opens The Survivor. The globe uses the [2015 Hubble OPAL global map](https://svs.gsfc.nasa.gov/12021/), credited to NASA, ESA, A. Simon (GSFC), M. Wong (UC Berkeley) and G. Orton (JPL-Caltech). The plate uses an accelerated rotation for the fictional archive. The exterior feed rotates through orbit, a rush toward the cockpit glass, and the five-person portrait dissolving into the crew chase. After four passes, the return broadcast shows CaseOh alone. The shot clock and motion pause offscreen, in a hidden tab, and using the pause control. Reduced motion shows a still.

Flight photographs uses the five supplied JPEGs in a contact sheet below the exterior camera. Each opens uncropped in the photo viewer. The keys use the entire brass silhouette clipped from the supplied pursuit still, including the face, ring, and teeth.

The project logo is the owner-supplied cabin portrait. The header and tab icon use small derivatives of the square original used for link previews.

Every page load starts with the supplied four-second Jupiter title film. The opening video requests audible autoplay on load. If the browser requires a gesture, it starts muted with a Tap for sound button over the film. A tap restarts it with audio from frame one. The MOV is encoded as H.264 for browser compatibility. The archive soundtrack is the original AAC stream extracted from the second supplied clip. It loops after the title ends, pauses during archive recordings and offers a Play music control where browsers require a gesture. Skip opens the archive quietly. Reduced-motion visitors can start the title manually.
