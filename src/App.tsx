import { useEffect, useState } from "react";
import ArchiveMusic from "./ArchiveMusic";
import OpeningTape from "./OpeningTape";
import Story, { jumpToChapter } from "./Story";
import FlightPhotos from "./FlightPhotos";
import { Jupiter } from "./Jupiter";
import { CA, BLACK_BOX, KEYS_TAPE_ID, X_URL } from "./config";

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
    "His voice appears in the early recording with Mateo, Speed and CaseOh.",
    "7712999362535771414",
  ],
  [
    "Joe Bartolozzi",
    "The accused",
    "Two editors tell the betrayal differently. One blames Joe. The other takes his side.",
    "7712711123706989855",
  ],
  [
    "Mateo O. Algo",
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
  const [audibleTape, setAudibleTape] = useState("");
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
            <ArchiveMusic afterFilm={afterFilm} tapePlaying={Boolean(audibleTape)} />
          </nav>
        </div>
      </header>
      <main>
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="intro">
              <div className="eyebrow">
                <b /> Open case &nbsp;/&nbsp; 2011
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
              <button className="replay-intro" onClick={() => { setAudibleTape(""); setScreening(true); window.scrollTo(0, 0); }}>Replay opening</button>
            </div>
            <div className="camera-console">
              <div className="camera-switch" role="group" aria-label="Camera feed">
                <button type="button" aria-pressed={camera === "orbit"} onClick={() => setCamera("orbit")}>Exterior</button>
                <button type="button" aria-pressed={camera === "cabin"} onClick={() => setCamera("cabin")}>Cabin feed</button>
              </div>
              {camera === "orbit" ? <Jupiter onPlay={() => jumpToChapter(KEYS_TAPE_ID)} /> : <Transmission onOpen={() => jumpToChapter(BLACK_BOX)} />}
            </div>
          </div>
        </section>
        <Story onAudible={setAudibleTape} />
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
        <div className="wrap footer-inner">
          <div>
            <div className="eyebrow">$INCIDENT</div>
            <p>Jupiter 2011 Incident</p>
            <small>A fan archive of the fictional expedition.</small>
          </div>
          <div className="footer-links">
            {CA ? (
              <>
                <code>{CA}</code>
                <button onClick={copy}>{copyState || "Copy address"}</button>
                <a href={"https://pump.fun/coin/" + CA}>Pump.fun</a>
                <a href={"https://dexscreener.com/solana/" + CA}>DexScreener</a>
              </>
            ) : null}
            <a href={X_URL}>Project X</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
export default App;
