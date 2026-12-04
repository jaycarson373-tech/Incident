import { useEffect, useRef, useState } from "react";
import { Fire } from "./Fire.js";
import { Jupiter } from "./Jupiter.js";
import { CA, CREW_CARDS, CREW_PHOTO, DEX_URL, KYM_URL, PUMP_URL, TAPES, TICKER, X_URL, type Tape } from "./config.js";

const XIcon = ({ size = 15 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true"><path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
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

/** The tapes' caption: white, heavy, black outline. */
const Cap = ({ children, as: T = "h2" }: { children: React.ReactNode; as?: "h1" | "h2" }) => <T className="cap">{children}</T>;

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
      <p>The next content may be discomforting to some viewers...</p>
    </div>
  );
}

function CopyCA() {
  const [done, setDone] = useState(false);
  if (!CA) return <p className="ca muted">CA: not live yet. It goes up on <a href={X_URL} target="_blank" rel="noreferrer">@jupiteronpf</a> first.</p>;
  return (
    <button className="ca" onClick={() => navigator.clipboard?.writeText(CA).then(() => { setDone(true); setTimeout(() => setDone(false), 1600); })} aria-label="Copy the contract address">
      <span>CA</span><code>{CA}</code><b>{done ? "copied" : "copy"}</b>
    </button>
  );
}

const HEADLINES = ["LIVE: ASTRONAUTS PREPARE FOR HISTORIC JUPITER MISSION", "BREAKING: CONTACT LOST WITH JUPITER CREW", "JUPITER EXPEDITION DISASTER: 4 CONFIRMED DECEASED, 1 SOLE SURVIVOR"];
function Chyron({ fixed }: { fixed?: number }) {
  const [i, setI] = useState(fixed ?? 0);
  useEffect(() => { if (fixed != null) return; const t = setInterval(() => setI((v) => (v + 1) % HEADLINES.length), 3800); return () => clearInterval(t); }, [fixed]);
  return (
    <div className="chyron" aria-hidden="true">
      <span className={`chyron-tag ${i === 0 ? "" : "breaking"}`}>{i === 0 ? "LIVE" : "BREAKING"}</span>
      <span className="chyron-text" key={i}>{HEADLINES[i]}</span>
      <span className="chyron-ch">11</span>
    </div>
  );
}

function Hero({ og = false }: { og?: boolean }) {
  return (
    <section className="hero" id="top">
      <Jupiter />
      <Fire className="hero-fire" />
      <span className="vcr hero-date" aria-hidden="true">NOV 13 2011</span>
      <span className="hero-rec" aria-hidden="true">retrieved footage 7</span>
      <div className="hero-copy">
        <Cap as="h1">JUPITER <span className="red">2011</span> INCIDENT</Cap>
        {og ? <span className="og-ticker">${TICKER}</span> : <>
          <p className="sub">“Yeah, as long as nobody loses the keys.”</p>
          <div className="ctas">
            <a className="btn" href={PUMP_URL} target="_blank" rel="noreferrer">Buy ${TICKER}</a>
            <a className="btn line" href="#footage">Watch the footage</a>
          </div>
          <CopyCA />
        </>}
      </div>
      <Chyron fixed={og ? 2 : undefined} />
    </section>
  );
}

function Ticker() {
  const items = ["Jupiter expedition disaster: 4 confirmed deceased", "Sole survivor returns to Earth", "Black box audio recovered", "Officials deny any involvement of the keys", `$${TICKER} trading on pump.fun`, "Know Your Meme names it Meme of the Month"];
  const row = [...items, ...items];
  return (
    <div className="ticker" aria-hidden="true">
      <b>JNN</b>
      <div className="ticker-run"><div>{row.map((w, i) => <span key={i}>{w}<i>|</i></span>)}</div></div>
    </div>
  );
}

// TikTok's own player, from the bare video ID: no share link, no referral, no caption or suggestions.
const player = (id: string, autoplay: boolean) => `https://www.tiktok.com/player/v1/${id}?autoplay=${autoplay ? 1 : 0}&music_info=0&description=0&rel=0&controls=1&progress_bar=1&play_button=1&volume_control=1&fullscreen_button=1&timestamp=1&loop=1&native_context_menu=0`;
const n2 = (i: number) => String(i + 1).padStart(2, "0");

function Screen({ tape, i, autoplay }: { tape: Tape; i: number; autoplay: boolean }) {
  if ("src" in tape) return (
    <div className="screen own">
      <video key={tape.src} src={tape.src} controls playsInline loop autoPlay={autoplay} preload="metadata" />
      <span className="own-label">retrieved footage {i + 1}</span>
      <span className="vcr own-date">NOV 13 2011</span>
    </div>
  );
  return (
    <div className="screen">
      <iframe key={tape.tiktok} src={player(tape.tiktok, autoplay)} title={`Tape ${n2(i)}: ${tape.title}`} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen referrerPolicy="no-referrer" />
    </div>
  );
}

function Footage() {
  const [cur, setCur] = useState(0);
  const [picked, setPicked] = useState(false);
  const tape = TAPES[cur];
  const go = (i: number) => { setCur((i + TAPES.length) % TAPES.length); setPicked(true); };
  return (
    <section className="block" id="footage">
      <Cap>RETRIEVED FOOTAGE</Cap>
      <div className="viewer">
        <div className="viewer-main">
          <div className="viewer-head"><span>TAPE {n2(cur)} / {n2(TAPES.length - 1)}</span><span className="vcr">NOV 13 2011</span></div>
          <Screen tape={tape} i={cur} autoplay={picked} />
          <div className="viewer-nav">
            <button onClick={() => go(cur - 1)} aria-label="Previous tape">◀ prev</button>
            <span>{tape.title}</span>
            <button onClick={() => go(cur + 1)} aria-label="Next tape">next ▶</button>
          </div>
        </div>
        <ol className="tape-list">
          {TAPES.map((t, i) => (
            <li key={i}>
              <button className={i === cur ? "on" : ""} onClick={() => go(i)}>
                <span className="tl-n">TAPE {n2(i)}</span>
                <span className="tl-t">{t.title}</span>
                <span className="tl-l">{t.len}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

type Row = { line?: string; status?: "dead" | "presumed dead" };
const CREW = 5;
const STEPS: Partial<Record<number, Row>>[] = [
  { 1: { line: "“THE KEYS ARE CHASING ME”" } },
  { 1: { line: "*unknown entity*" } },
  { 1: { line: "“O A-” *cut*" } },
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
    <section className="block" id="blackbox">
      <div className="blackbox" ref={ref}>
        {rows.map((r, i) => (
          <div className="bb-row" key={i}>
            <div className="bb-face" aria-hidden="true"><Astronaut /></div>
            <span className="bb-line">{r.status ? `(${r.status})` : r.line ?? ""}</span>
          </div>
        ))}
        <span className="bb-label">Blackbox Audio<br />(Disturbing Content, Be Advised)</span>
        {done && <button className="bb-replay" onClick={() => setRun((v) => v + 1)}>replay</button>}
      </div>
    </section>
  );
}

function Memorial() {
  const [ok, setOk] = useState(true);
  return (
    <section className="block" id="crew">
      {ok && <img className="crew-photo" src={CREW_PHOTO} alt="The crew before launch" onError={() => setOk(false)} />}
      <div className="cards">
        {CREW_CARDS.map((c, i) => (
          <div className={`card ${c.state === "SOLE SURVIVOR" ? "survivor" : ""}`} key={i}>
            <div className="card-face" aria-hidden="true"><Astronaut /></div>
            <p>{c.name ? <span className="card-name">{c.name.toUpperCase()}</span> : <span className="redact">██████ ███████</span>}<br />{c.state}</p>
          </div>
        ))}
      </div>
      <div className="title-cards">
        <div className="title-card">20 Years Later</div>
        <div className="title-card">After The<br />Jupiter Incident</div>
      </div>
    </section>
  );
}

function Buy() {
  return (
    <section className="block buy" id="buy">
      <Cap>${TICKER}</Cap>
      <CopyCA />
      <div className="ctas">
        {DEX_URL && <a className="btn line" href={DEX_URL} target="_blank" rel="noreferrer">DexScreener</a>}
        <a className="btn line" href={X_URL} target="_blank" rel="noreferrer"><XIcon /> @jupiteronpf</a>
      </div>
    </section>
  );
}

export default function App() {
  if (new URLSearchParams(location.search).has("og")) return <div className="og"><Hero og /></div>;
  return (
    <>
      <Intro />
      <div className="grain" aria-hidden="true" />
      <header className="nav">
        <a className="brand" href="#top">${TICKER}</a>
        <a className="icon" href={X_URL} target="_blank" rel="noreferrer" aria-label="@jupiteronpf on X"><XIcon /></a>
        <a className="btn sm" href={PUMP_URL} target="_blank" rel="noreferrer">Buy</a>
      </header>
      <main>
        <Hero />
        <Ticker />
        <Footage />
        <BlackBox />
        <Memorial />
        <Buy />
      </main>
      <footer className="foot">
        <Fire mode="embers" density={0.5} className="foot-fire" />
        <p>nobody was supposed to lose the keys.</p>
        <nav><a href={X_URL} target="_blank" rel="noreferrer">X</a>{DEX_URL && <a href={DEX_URL} target="_blank" rel="noreferrer">DexScreener</a>}<a href={KYM_URL} target="_blank" rel="noreferrer">Know Your Meme</a></nav>
        <small>Fan-made tribute to the meme. Not affiliated with anyone named or shown.</small>
      </footer>
    </>
  );
}
