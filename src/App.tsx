import { useEffect, useRef, useState } from "react";
import { Fire } from "./Fire.js";
import { Jupiter } from "./Jupiter.js";
import { CA, CREW_PHOTO, DEX_URL, KYM_URL, PUMP_URL, TICKER, TIKTOK_IDS, X_URL } from "./config.js";

const XIcon = ({ size = 15 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true"><path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
);
const GoldKey = ({ w = 70 }: { w?: number }) => (
  <svg viewBox="0 0 120 44" width={w} height={(w * 44) / 120} aria-hidden="true">
    <defs><linearGradient id="kg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff0b8" /><stop offset=".45" stopColor="#f1b93a" /><stop offset="1" stopColor="#9a6410" /></linearGradient></defs>
    <circle cx="22" cy="22" r="17" fill="none" stroke="url(#kg)" strokeWidth="8" />
    <path d="M38 17h76v10h-10v10h-9V27h-8v7h-9v-7H38z" fill="url(#kg)" />
  </svg>
);
/** A crew portrait: helmet, visor and suit, in black and white like the memorial cards. */
const Astronaut = () => (
  <svg viewBox="0 0 100 120" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <defs><radialGradient id="visor" cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#5a5a5a" /><stop offset=".55" stopColor="#1a1a1a" /><stop offset="1" stopColor="#050505" /></radialGradient></defs>
    <path d="M6 120 C6 90 24 80 50 80 C76 80 94 90 94 120Z" fill="#ececec" stroke="#b5b5b5" strokeWidth="2" />
    <path d="M30 92 L30 120 M70 92 L70 120" stroke="#c9c9c9" strokeWidth="3" />
    <rect x="36" y="70" width="28" height="14" rx="3" fill="#d4d4d4" />
    <circle cx="50" cy="46" r="31" fill="#f6f6f6" stroke="#c4c4c4" strokeWidth="3" />
    <ellipse cx="50" cy="48" rx="22" ry="18" fill="url(#visor)" />
    <ellipse cx="42" cy="41" rx="7" ry="3.5" fill="#fff" opacity=".45" />
    <circle cx="76" cy="100" r="6" fill="#7d7d7d" />
  </svg>
);
const Title = ({ as = "h1" }: { as?: "h1" | "h2" }) => {
  const T = as;
  return <T className="meme-title">JUPITER <span className="red">2011</span> INCIDENT</T>;
};

/** Is this element on screen? Used to start timed sequences only when they're seen. */
function useSeen<T extends Element>() {
  const ref = useRef<T>(null);
  const [seen, set] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && set(true), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen] as const;
}

/** Captions in the tapes' style: white text on a black box, one line after another. */
function Subs({ lines, every = 2400 }: { lines: string[]; every?: number }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const t = setInterval(() => setI((v) => (v + 1) % lines.length), every);
    return () => clearInterval(t);
  }, [seen, lines.length, every]);
  return <div ref={ref} className="subs" aria-live="polite"><span key={i}>{lines[i]}</span></div>;
}

function Intro() {
  const [show, setShow] = useState(() => { try { return !sessionStorage.getItem("incident-played"); } catch { return true; } });
  useEffect(() => {
    if (!show) return;
    try { sessionStorage.setItem("incident-played", "1"); } catch { /* private mode */ }
    const t = setTimeout(() => setShow(false), 2400);
    return () => clearTimeout(t);
  }, [show]);
  if (!show) return null;
  return (
    <div className="intro" onClick={() => setShow(false)} role="presentation">
      <div className="intro-in">
        <span className="intro-warn">The following footage may be discomforting to some viewers…</span>
        <span className="vcr">▶ PLAY · NOV 13 2011</span>
      </div>
      <i className="tracking" />
    </div>
  );
}

function CopyCA({ big = false }: { big?: boolean }) {
  const [done, setDone] = useState(false);
  if (!CA) return <div className={`ca ${big ? "big" : ""}`}><span className="vt">CA</span><code>Contract drops at launch. Watch the X.</code></div>;
  return (
    <button className={`ca ${big ? "big" : ""}`} onClick={() => navigator.clipboard?.writeText(CA).then(() => { setDone(true); setTimeout(() => setDone(false), 1600); })} aria-label="Copy the contract address">
      <span className="vt">CA</span><code>{CA}</code><em>{done ? "COPIED" : "COPY"}</em>
    </button>
  );
}

function Nav() {
  const [solid, setSolid] = useState(false);
  useEffect(() => { const on = () => setSolid(scrollY > 40); on(); addEventListener("scroll", on, { passive: true }); return () => removeEventListener("scroll", on); }, []);
  return (
    <header className={`nav ${solid ? "solid" : ""}`}>
      <a className="brand" href="#top"><span className="brand-dot" />${TICKER}</a>
      <nav aria-label="Sections"><a href="#footage">Footage</a><a href="#blackbox">Black box</a><a href="#evidence">Evidence</a><a href="#board">Board</a></nav>
      <div className="nav-r">
        <a className="icon-btn" href={X_URL} target="_blank" rel="noreferrer" aria-label="$INCIDENT on X"><XIcon /></a>
        <a className="btn fire-btn sm" href={PUMP_URL} target="_blank" rel="noreferrer">BUY</a>
      </div>
    </header>
  );
}

const HEADLINES = ["LIVE: ASTRONAUTS PREPARE FOR HISTORIC JUPITER MISSION", "BREAKING: CONTACT LOST WITH JUPITER CREW", "JUPITER EXPEDITION DISASTER: 4 CONFIRMED DECEASED, 1 SOLE SURVIVOR"];
function Chyron() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((v) => (v + 1) % HEADLINES.length), 3800); return () => clearInterval(t); }, []);
  return (
    <div className="chyron" aria-hidden="true">
      <span className={`chyron-tag ${i === 0 ? "live" : "breaking"}`}>{i === 0 ? "LIVE" : "BREAKING"}</span>
      <span className="chyron-text" key={i}>{HEADLINES[i]}</span>
      <span className="chyron-ch">11</span>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="stars" aria-hidden="true" />
      <Jupiter />
      <Fire className="hero-fire" />
      <span className="vcr hero-date" aria-hidden="true">NOV 13 2011</span>
      <span className="hero-rec" aria-hidden="true"><i className="rec" /> retrieved footage 7</span>
      <div className="hero-copy">
        <Title />
        <p className="lede">Five astronauts. One mission to Jupiter. Nobody was supposed to lose the keys.</p>
        <div className="ctas">
          <a className="btn fire-btn" href={PUMP_URL} target="_blank" rel="noreferrer">BUY ${TICKER}</a>
          <a className="btn ghost-btn" href="#footage">▶ WATCH THE FOOTAGE</a>
        </div>
        <CopyCA />
      </div>
      <Chyron />
    </section>
  );
}

function Ticker() {
  const items = ["Jupiter expedition disaster: 4 confirmed deceased", "One sole survivor returns to Earth", "Black box audio recovered", "Officials deny any involvement of the keys", `$${TICKER} live on pump.fun`, "Know Your Meme: Meme of the Month"];
  const row = [...items, ...items];
  return (
    <div className="ticker" aria-hidden="true">
      <b>JNN</b>
      <div className="ticker-run"><div>{row.map((w, i) => <span key={i}>{w}<i>|</i></span>)}</div></div>
    </div>
  );
}

/* ---------------------------------------------------------------- the footage */

function Porthole() {
  return <div className="porthole" aria-hidden="true"><Jupiter className="tiny" /></div>;
}

function Footage() {
  return (
    <section className="sec" id="footage">
      <div className="sec-head">
        <span className="vt tag">RETRIEVED FOOTAGE</span>
        <h2>The footage.</h2>
        <p className="muted">Everything recovered from the mission, in order.</p>
      </div>
      <div className="clips">
        <article className="clip news">
          <span className="clip-cap">BEFORE <span className="red">2011</span> JUPITER LIFTOFF</span>
          <div className="clip-scene launchpad" aria-hidden="true"><i className="pad-sun" /><i className="pad-tower" /><i className="pad-rocket" /></div>
          <div className="clip-chyron"><b>LIVE: ASTRONAUTS PREPARE FOR HISTORIC JUPITER MISSION</b><span>11</span></div>
          <Subs lines={["Less than 24hrs till liftoff to Jupiter!", "Yo, we're going to Jupiter bro!", "Yeah. As long as nobody loses the keys."]} />
        </article>

        <article className="clip">
          <span className="clip-cap">DURING <span className="red">2011</span> JUPITER EXPEDITION</span>
          <div className="clip-scene cabin" aria-hidden="true"><Porthole /></div>
          <span className="clip-label">retrieved footage 4</span>
          <Subs lines={["Day 212 on the way to Jupiter.", "& that's our flight engineer back there.", "O-okay, okay!"]} />
        </article>

        <article className="clip dark">
          <span className="clip-cap">RETRIEVED FOOTAGE 5</span>
          <div className="clip-scene void" aria-hidden="true"><span className="float-key"><GoldKey w={92} /></span><span className="float-key k2"><GoldKey w={54} /></span><span className="float-key k3"><GoldKey w={38} /></span></div>
          <span className="vcr clip-date">NOV 13 2011</span>
          <Subs lines={["What is that?", "Is that… a key?", "Close the hatch. CLOSE THE HATCH."]} />
        </article>

        <article className="clip dark">
          <span className="clip-cap">THE TRAITOR</span>
          <div className="clip-scene hatch" aria-hidden="true"><i className="hatch-door" /><i className="hatch-light" /></div>
          <span className="clip-label">retrieved footage 6</span>
          <Subs lines={["Somebody opened the hatch.", "Somebody let them in.", "Nobody was supposed to lose the keys."]} />
        </article>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- black box audio */

type Row = { line?: string; status?: "dead" | "presumed dead" };
const CREW = 5;
// Each step sets what each crew member says and their status, like the recovered transcript.
const STEPS: Partial<Record<number, Row>>[] = [
  { 1: { line: "“THE KEYS ARE CHASING ME”" } },
  { 1: { line: "*unknown entity*" } },
  { 1: { line: "“O A—” *cut*" } },
  { 1: { status: "presumed dead" }, 0: { line: "*unintelligible screaming*" } },
  { 0: { status: "dead" }, 3: { line: "*unintelligible*" } },
  { 3: { status: "dead" }, 2: { line: "“I GOT A GUN!”" } },
  { 2: { line: "*shooting*" }, 4: { status: "dead" } },
  { 2: { line: "*shooting* “AHHH!”" } },
  { 2: { status: "dead" } },
];

function BlackBox() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const [step, setStep] = useState(-1);
  const [run, setRun] = useState(0);
  useEffect(() => {
    if (!seen) return;
    setStep(-1);
    let i = -1;
    const t = setInterval(() => { i++; if (i >= STEPS.length) { clearInterval(t); return; } setStep(i); }, 1500);
    return () => clearInterval(t);
  }, [seen, run]);
  const rows: Row[] = Array.from({ length: CREW }, () => ({}));
  for (let s = 0; s <= step; s++) for (const [k, v] of Object.entries(STEPS[s] ?? {})) {
    const r = rows[+k];
    if (v?.line) r.line = v.line;
    if (v?.status) { r.status = v.status; r.line = undefined; }
  }
  const done = step >= STEPS.length - 1;
  return (
    <section className="sec" id="blackbox">
      <div className="sec-head">
        <span className="vt tag">BLACKBOX AUDIO · DISTURBING CONTENT, BE ADVISED</span>
        <h2>The black box.</h2>
        <p className="muted">The last recording from the ship. Five crew. One channel each.</p>
      </div>
      <div className="blackbox" ref={ref}>
        <div className="bb-rows">
          {rows.map((r, i) => (
            <div className={`bb-row ${r.status ? "gone" : ""}`} key={i}>
              <div className="bb-face" aria-hidden="true"><Astronaut /><span>0{i + 1}</span></div>
              <div className="bb-line">
                {r.status ? <span className="bb-status">({r.status})</span> : r.line ? <span className="bb-say" key={r.line}>{r.line}</span> : <span className="bb-idle">· · ·</span>}
              </div>
            </div>
          ))}
        </div>
        <span className="bb-label">Blackbox Audio<br />(Disturbing Content, Be Advised)</span>
        {done && <div className="bb-end"><span className="vcr">SIGNAL LOST</span><button className="btn ghost-btn sm" onClick={() => setRun((v) => v + 1)}>↻ REPLAY</button></div>}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- memorial */

function Memorial() {
  const [ok, setOk] = useState(true);
  return (
    <section className="sec memorial" id="memorial">
      <div className="sec-head">
        <span className="vt tag">IN MEMORY</span>
        <h2>The crew.</h2>
        <p className="muted">Four confirmed deceased. One came home. Names withheld.</p>
      </div>
      <figure className="crew-photo">
        {ok ? <img src={CREW_PHOTO} alt="The crew in their suits before launch" onError={() => setOk(false)} /> : <div className="crew-missing"><span className="vt">CREW PHOTO · CLASSIFIED</span></div>}
        <figcaption className="vt">JUPITER 2011 · OFFICIAL CREW PORTRAIT</figcaption>
      </figure>
      <div className="cards">
        {[0, 1, 2, 3].map((i) => (
          <div className="card" key={i}>
            <div className="card-face" aria-hidden="true"><Astronaut /></div>
            <span className="card-name"><span className="bar" style={{ width: `${60 + ((i * 17) % 30)}%` }} /></span>
            <span className="card-state">DECEASED</span>
          </div>
        ))}
        <div className="card survivor">
          <div className="card-face" aria-hidden="true"><Astronaut /></div>
          <span className="card-name"><span className="bar" style={{ width: "70%" }} /></span>
          <span className="card-state">SOLE SURVIVOR</span>
        </div>
      </div>
      <div className="after">
        <div className="after-card">
          <span className="after-title">20 Years Later</span>
        </div>
        <div className="after-scene">
          <Fire mode="embers" density={0.5} className="after-fire" />
          <span className="clip-cap">AFTER THE JUPITER INCIDENT</span>
          <Subs lines={["What happened up there?", "Sir, can you tell us anything?", "Sir."]} every={2600} />
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- evidence */

// TikTok's own player, from the bare video ID: no share link, no referral, no caption or suggestions.
const player = (id: string) => `https://www.tiktok.com/player/v1/${id}?music_info=0&description=0&rel=0&controls=1&progress_bar=1&play_button=1&volume_control=1&fullscreen_button=1&timestamp=0&loop=1&native_context_menu=0`;
function Evidence() {
  return (
    <section className="sec evidence" id="evidence">
      <div className="sec-head">
        <span className="vt tag">EVIDENCE LOCKER</span>
        <h2>Evidence.</h2>
        <p className="muted">The tapes that broke the story.</p>
      </div>
      <div className="tapes">
        {TIKTOK_IDS.map((id, i) => (
          <figure className="tape" key={id}>
            <div className="tape-card">
              <iframe src={player(id)} title={`Evidence ${i + 1}`} loading="lazy" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen referrerPolicy="no-referrer" />
            </div>
            <figcaption className="vt tape-cap">EVIDENCE #{String(i + 1).padStart(3, "0")}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Record() {
  return (
    <section className="sec record">
      <div className="record-card">
        <Fire mode="embers" className="record-fire" />
        <span className="vt tag">THE INTERNET VOTED</span>
        <h2>Meme of the Month.</h2>
        <p className="record-sub">Know Your Meme · November 2026</p>
        <blockquote>“Snuck up on us in the last week of November and absolutely crushed the competition.”</blockquote>
        <a className="btn ghost-btn" href={KYM_URL} target="_blank" rel="noreferrer">READ THE ENTRY ↗</a>
      </div>
    </section>
  );
}

function Board() {
  const code = (CA || "JUPITER2011INCIDENTNOBODYLOSESTHEKEYS").replace(/[^A-Za-z0-9]/g, "");
  return (
    <section className="sec board" id="board">
      <div className="sec-head">
        <span className="vt tag">BOARDING NOW</span>
        <h2>Board the ship.</h2>
        <p className="muted">One way to Jupiter. Keep an eye on the keys.</p>
      </div>
      <div className="pass">
        <div className="pass-main">
          <div className="pass-top"><b>JUPITER 2011 MISSION</b><span className="vt">CREW BOARDING PASS · ONE WAY</span></div>
          <div className="pass-route">
            <div><span className="vt">FROM</span><b>EARTH</b></div>
            <span className="pass-arrow" aria-hidden="true">→</span>
            <div><span className="vt">TO</span><b>JUPITER</b></div>
          </div>
          <dl className="pass-fields">
            <div><dt className="vt">CREW MEMBER</dt><dd>YOU</dd></div>
            <div><dt className="vt">LIFTOFF</dt><dd>NOV 2011</dd></div>
            <div><dt className="vt">GATE</dt><dd>PUMP.FUN</dd></div>
            <div><dt className="vt">SEAT</dt><dd>${TICKER}</dd></div>
          </dl>
          <CopyCA big />
        </div>
        <div className="pass-stub" aria-hidden="true">
          <span className="vt">DAY 212</span>
          <div className="barcode">{code.split("").slice(0, 30).map((ch, i) => <i key={i} style={{ width: `${1 + (ch.charCodeAt(0) % 4)}px` }} />)}</div>
          <span className="vt">DON'T LOSE THE KEYS</span>
        </div>
      </div>
      <div className="links">
        <a className="btn fire-btn" href={PUMP_URL} target="_blank" rel="noreferrer">BUY ON PUMP.FUN</a>
        {DEX_URL && <a className="btn ghost-btn" href={DEX_URL} target="_blank" rel="noreferrer">DEXSCREENER ↗</a>}
        <a className="btn ghost-btn" href={X_URL} target="_blank" rel="noreferrer"><XIcon /> @JUPITERONPF</a>
      </div>
      <ol className="steps">
        <li><b>Get a wallet.</b> Phantom or Solflare.</li>
        <li><b>Load it with SOL.</b> Any exchange works.</li>
        <li><b>Board.</b> Open ${TICKER} on pump.fun, or paste the CA, and swap.</li>
      </ol>
    </section>
  );
}

/** /?og renders the link-preview frame (1200x630) from the same art as the hero. */
function OgCard() {
  return (
    <div className="og">
      <div className="noise" aria-hidden="true" />
      <div className="scan" aria-hidden="true" />
      <section className="hero">
        <div className="stars" aria-hidden="true" />
        <Jupiter />
        <Fire className="hero-fire" />
        <span className="vcr hero-date" aria-hidden="true">NOV 13 2011</span>
        <span className="hero-rec" aria-hidden="true"><i className="rec" /> retrieved footage 7</span>
        <div className="hero-copy">
          <Title />
          <span className="og-ticker">${TICKER}</span>
        </div>
        <div className="chyron" aria-hidden="true">
          <span className="chyron-tag breaking">BREAKING</span>
          <span className="chyron-text">JUPITER EXPEDITION DISASTER: 4 CONFIRMED DECEASED, 1 SOLE SURVIVOR</span>
          <span className="chyron-ch">11</span>
        </div>
      </section>
    </div>
  );
}

export default function App() {
  if (new URLSearchParams(location.search).has("og")) return <OgCard />;
  return (
    <>
      <Intro />
      <div className="noise" aria-hidden="true" />
      <div className="scan" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <Footage />
        <BlackBox />
        <Memorial />
        <Evidence />
        <Record />
        <Board />
      </main>
      <footer className="foot">
        <Fire mode="embers" density={0.6} className="foot-fire" />
        <h3>NOBODY WAS SUPPOSED TO LOSE THE KEYS.</h3>
        <div className="foot-links">
          <a href={X_URL} target="_blank" rel="noreferrer"><XIcon /> X</a>
          <a href={PUMP_URL} target="_blank" rel="noreferrer">pump.fun</a>
          {DEX_URL && <a href={DEX_URL} target="_blank" rel="noreferrer">DexScreener</a>}
          <a href={KYM_URL} target="_blank" rel="noreferrer">Know Your Meme</a>
        </div>
        <p className="vt fine">${TICKER} is a memecoin. No roadmap. No promises. Just the footage.</p>
      </footer>
    </>
  );
}
