import { useEffect, useState } from "react";
import ArchiveMusic from "./ArchiveMusic";
import OpeningTape from "./OpeningTape";
import Story, { jumpToChapter } from "./Story";
import ContactPrint from "./ContactPrint";
import FlightPhotos from "./FlightPhotos";
import { Jupiter } from "./Jupiter";
import { CA, BLACK_BOX, SURVIVOR, X_URL, X_COMMUNITY_URL } from "./config";

const crew = [
  [
    "CaseOh",
    "The survivor",
    "In the return broadcast, reporters crowd around the only astronaut to come home.",
    "7711564926417980686",
  ],
  [
    "IShowSpeed",
    "On the recording",
    "One of the voices shared by both early versions of the crew’s last transmission.",
    "7712999362535771414",
  ],
  [
    "KreekCraft",
    "On the recording",
    "His voice appears in the early recording with Mateo O Algo, Speed and CaseOh.",
    "7712999362535771414",
  ],
  [
    "Joe Bartolozzi",
    "The accused",
    "The crew call Joe’s name in the recording of the accusation.",
    "7712711123706989855",
  ],
  [
    "Mateo O Algo",
    "Before the flight",
    "The prequel follows the kid in the striped shirt who wanted to be an astronaut.",
    "7714779635241815318",
  ],
] as const;

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Incident archive home">
      <img className="crew-mark" src="/brand/crew-mark.jpg" width="44" height="44" alt="" />
      INCIDENT ARCHIVE
    </a>
  );
}
function Transmission({ onOpen }: { onOpen: () => void }) {
  const [motion, setMotion] = useState(false);
  const [ended, setEnded] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotion(!query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return (
    <div className="transmission">
      <div className="feed-header">
        <span>BLACK BOX / CAM 01</span>
        <span>▰ REC</span>
      </div>
      <button
        className="feed-screen"
        onClick={onOpen}
        aria-label="Open the full black-box recording"
      >
        {motion && !ended ? (
          <video
            muted
            autoPlay
            playsInline
            onEnded={() => setEnded(true)}
            onError={() => setEnded(true)}
            preload="metadata"
            poster="/archive/transmission.webp"
            src="/archive/transmission.mp4"
            aria-hidden="true"
          />
        ) : (
          <img src="/archive/transmission.webp" alt="" />
        )}
        {(ended || !motion) && (
          <span className="feed-replay">Play cabin recording</span>
        )}
        <span className="feed-caption">CABIN FEED</span>
      </button>
      <div className="feed-footer">
        <span>JUPITER EXPEDITION</span>
        <span>2011</span>
      </div>
    </div>
  );
}
function App() {
  const [screening, setScreening] = useState(true);
  const [afterFilm, setAfterFilm] = useState(false);
  const [tapePlaying, setTapePlaying] = useState(false);
  const [camera, setCamera] = useState<"orbit" | "cabin">("orbit");
  const [copyState, setCopyState] = useState("");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CA);
      setCopyState("Copied");
    } catch {
      setCopyState("Select the address to copy it.");
    }
  };
  if (new URLSearchParams(location.search).has("og"))
    return (
      <main className="og">
        <div>
          <small>THE FLIGHT ARCHIVE</small>
          <h1>
            The Jupiter
            <br />
            <em>Incident.</em>
          </h1>
          <p>Five aboard. One returned.</p>
        </div>
        <img
          className="share-planet"
          src="/brand/flight-crew.jpg"
          alt="The Jupiter Incident crew"
        />
      </main>
    );
  if (screening) return <OpeningTape onClose={ended => {
    setAfterFilm(ended);
    setScreening(false);
    requestAnimationFrame(() => {
      const target = document.getElementById(location.hash.slice(1));
      if (target) target.scrollIntoView();
      else document.getElementById("case-title")?.focus({ preventScroll: true });
    });
  }} />;
  return (
    <div id="top">
      <a className="skip" href="#recordings">
        Skip to recordings
      </a>
      <header>
        <div className="wrap header-inner">
          <Brand />
          <nav aria-label="Main">
            <a href="#recordings">Film</a>
            <a href="#photos">Photos</a>
            <a href="#manifest">Crew</a>
            <a href="#incident">$INCIDENT</a>
            <ArchiveMusic afterFilm={afterFilm} tapePlaying={tapePlaying} />
          </nav>
          <a className="project-x" href={X_URL} aria-label="Project on X">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.9 2h3.68l-8.04 9.2L24 22h-7.41l-5.81-7.6L4.12 22H.43l8.6-9.84L0 2h7.6l5.25 6.94L18.9 2ZM17.6 20h2.04L6.48 3.9H4.3L17.6 20Z"/></svg>
          </a>
        </div>
      </header>
      <main>
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="intro">
              <div className="eyebrow">
                <b /> Open case / <time dateTime="2011-08-29">August 29, 2011</time>
              </div>
              <h1 id="case-title" tabIndex={-1}>
                The Jupiter
                <br />
                <em>Incident.</em>
              </h1>
              <p className="standfirst">
                Five went to Jupiter in 2011.
                <br />
                Only CaseOh came home.
              </p>
              <a className="scroll-start" href="#recordings">Scroll through the flight <span aria-hidden="true">↓</span></a>
              <button className="replay-intro" onClick={() => { setTapePlaying(false); setScreening(true); window.scrollTo(0, 0); }}>Replay opening</button>
            </div>
            <div className="camera-console">
              <div className="camera-switch" role="group" aria-label="Camera feed">
                <button type="button" aria-pressed={camera === "orbit"} onClick={() => setCamera("orbit")}>Exterior</button>
                <button type="button" aria-pressed={camera === "cabin"} onClick={() => setCamera("cabin")}>Cabin feed</button>
              </div>
              {camera === "orbit" ? <Jupiter onPlay={() => jumpToChapter(SURVIVOR)} /> : <Transmission onOpen={() => jumpToChapter(BLACK_BOX)} />}
            </div>
          </div>
        </section>
        <Story onPlayback={setTapePlaying} />
        <FlightPhotos />
        <section id="manifest" className="manifest section">
          <div className="wrap">
            <div className="eyebrow">
              <b /> Flight manifest
            </div>
            <h2>
              The crew<span>.</span>
            </h2>
            <p className="dek">
              Five names on the manifest. One face in the return broadcast.
            </p>
            <div className="manifest-grid" id="crew">
              <figure className="report">
                <img
                  src="/archive/return.jpg"
                  loading="lazy"
                  alt="Mock news broadcast showing CaseOh alone in a spacesuit after the mission"
                />
                <figcaption>
                  Return broadcast / CaseOh arrives back on Earth.
                </figcaption>
              </figure>
              <div className="roll">
                {crew.map(([name, role, bio, i]) => (
                  <details key={name}>
                    <summary>
                      <span>{name}</span>
                      <small>{role}</small>
                    </summary>
                    <p>{bio}</p>
                    <button onClick={() => jumpToChapter(i)}>
                      Play the related tape
                    </button>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer id="incident">
        <ContactPrint />
        <div className="wrap footer-inner">
          <div>
            <div className="eyebrow">$INCIDENT</div>
            <p>Jupiter 2011 Incident</p>
          </div>
          <div className="footer-links">
            <div className="contract-slot">
              <small>Contract address</small>
              {CA ? <><code>{CA}</code><button type="button" onClick={copy} aria-live="polite">{copyState || "Copy CA"}</button></> : <span>CA coming soon</span>}
            </div>
            <a href={CA ? "https://dexscreener.com/solana/" + CA : "https://dexscreener.com/solana"}>DEX Screener ↗</a>
            <a href={CA ? "https://pump.fun/coin/" + CA : "https://pump.fun/"}>Pump.fun ↗</a>
            <a href={X_COMMUNITY_URL}>X Community ↗</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
export default App;
