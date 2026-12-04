import { useEffect, useState } from "react";
import ArchiveMusic from "./ArchiveMusic";
import OpeningTape, { shouldOpenTape } from "./OpeningTape";
import Receiver from "./Receiver";
import FlightPhotos from "./FlightPhotos";
import { Jupiter } from "./Jupiter";
import { CA, tapes, KEYS_TAPE_ID, X_URL } from "./config";

const crew = [
  [
    "CaseOh",
    "The survivor",
    "In the return broadcast, reporters crowd around the only astronaut to come home.",
    4,
  ],
  [
    "IShowSpeed",
    "On the recording",
    "One of the voices shared by both early versions of the crew’s last transmission.",
    0,
  ],
  [
    "KreekCraft",
    "On the recording",
    "His voice appears in the early recording with Mateo, Speed and CaseOh.",
    0,
  ],
  [
    "Joe Bartolozzi",
    "The accused",
    "Two editors tell the betrayal differently. One blames Joe. The other takes his side.",
    1,
  ],
  [
    "Mateo O. Algo",
    "Before the flight",
    "The prequel follows the kid in the striped shirt who wanted to be an astronaut.",
    2,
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
  const [screening, setScreening] = useState(shouldOpenTape);
  const [afterFilm, setAfterFilm] = useState(false);
  const [audibleTape, setAudibleTape] = useState("");
  const [camera, setCamera] = useState<"orbit" | "cabin">("orbit");
  const [selected, setSelected] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [failedTape, setFailedTape] = useState("");
  const [copyState, setCopyState] = useState("");
  const tape = tapes[selected];
  const openTape = (index: number, fromOtherSection = false) => {
    setSelected(index);
    setPlaying(true);
    if (fromOtherSection)
      requestAnimationFrame(() =>
        document.getElementById("viewer")?.focus({ preventScroll: false }),
      );
  };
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
    requestAnimationFrame(() => document.getElementById("case-title")?.focus({ preventScroll: true }));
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
            <a href="#recordings">Recordings</a>
            <a href="#photos">Photos</a>
            <a href="#manifest">Crew</a>
            <a href="#incident">$INCIDENT</a>
            <ArchiveMusic afterFilm={afterFilm} tapePlaying={playing && audibleTape === tape.id} />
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
              <p className="intro-copy">
                One tape ends with a name. The news broadcast gives no cause. What happened in the cabin?
              </p>
              <button className="play-main" onClick={() => { setPlaying(false); setAudibleTape(""); setScreening(true); window.scrollTo(0, 0); }}>
                <span aria-hidden="true">▶︎</span> Replay the opening{" "}
                <small>0:04</small>
              </button>
              <a className="radio-link" href="#receiver">Tune the receiver</a>
            </div>
            <div className="camera-console">
              <div className="camera-switch" role="group" aria-label="Camera feed">
                <button type="button" aria-pressed={camera === "orbit"} onClick={() => setCamera("orbit")}>Exterior</button>
                <button type="button" aria-pressed={camera === "cabin"} onClick={() => setCamera("cabin")}>Cabin feed</button>
              </div>
              {camera === "orbit" ? <Jupiter onPlay={() => openTape(tapes.findIndex(t => t.id === KEYS_TAPE_ID), true)} /> : <Transmission onOpen={() => openTape(0, true)} />}
            </div>
          </div>
        </section>
        <Receiver onPlay={id => openTape(tapes.findIndex(item => item.id === id), true)} />
        <FlightPhotos />
        <section className="tapes section" id="recordings">
          <div className="wrap">
            <div className="section-head" id="footage">
              <div className="eyebrow">
                <b /> Recovered footage
              </div>
              <h2>
                The recordings<span>.</span>
              </h2>
              <p>
                Start with the black box. Follow the other cuts through first
                contact, the betrayal and the return.
              </p>
            </div>
            <div className="tape-layout">
              <article
                className="viewer"
                id="viewer"
                tabIndex={-1}
                aria-label="Selected recording"
              >
                <div className="monitor">
                  <div className="monitor-label">
                    TAPE {String(selected + 1).padStart(2, "0")} /{" "}
                    {String(tapes.length).padStart(2, "0")}
                  </div>
                  {playing ? (
                    <video
                      key={tape.id}
                      src={tape.src ?? "/tapes/" + tape.id + ".mp4"}
                      poster={"/archive/" + tape.id + ".webp"}
                      aria-label={tape.title}
                      controls
                      playsInline
                      autoPlay
                      onPlay={() => setAudibleTape(tape.id)}
                      onPause={() => setAudibleTape(current => current === tape.id ? "" : current)}
                      onEnded={() => setAudibleTape("")}
                      onError={() => { setFailedTape(tape.id); setAudibleTape(""); }}
                      onLoadedData={() => setFailedTape("")}
                    />
                  ) : (
                    <button
                      className="poster"
                      onClick={() => setPlaying(true)}
                      aria-label={"Play " + tape.title}
                    >
                      <img src={"/archive/" + tape.id + ".webp"} alt="" />
                      <span aria-hidden="true">▶︎</span>
                    </button>
                  )}
                </div>
                <div className="viewer-copy" aria-live="polite">
                  <div className="eyebrow">
                    {tape.chapter} · {tape.duration}
                  </div>
                  <h3>{tape.title}</h3>
                  <p>{tape.note}</p>
                  {failedTape === tape.id && (
                    <p role="status">
                      This tape could not load. Refresh to try again.
                    </p>
                  )}
                </div>
                <div className="tape-controls">
                  <button
                    onClick={() =>
                      openTape((selected + tapes.length - 1) % tapes.length)
                    }
                  >
                    Previous tape
                  </button>
                  <button
                    onClick={() => openTape((selected + 1) % tapes.length)}
                  >
                    Next tape
                  </button>
                </div>
              </article>
              <ol className="index" aria-label="Tape index">
                {tapes.map((t, i) => (
                  <li key={t.id}>
                    <button
                      onClick={() =>
                        openTape(
                          i,
                          window.matchMedia("(max-width: 760px)").matches,
                        )
                      }
                      aria-pressed={i === selected}
                    >
                      <span className="number">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <img
                        src={"/archive/" + t.id + ".webp"}
                        loading="lazy"
                        alt=""
                      />
                      <span className="tape-name">
                        {t.title}
                        <small>{t.chapter}</small>
                      </span>
                      <span className="duration">{t.duration}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
        <section className="mateo-section" aria-labelledby="mateo-title">
          <div className="wrap mateo-feature">
            <img
              src="/archive/classroom.webp"
              alt="Mateo raises his hand in class before the Jupiter mission"
              loading="lazy"
            />
            <div>
              <div className="eyebrow">
                <b /> Before the mission
              </div>
              <h2 id="mateo-title">Mateo O. Algo.</h2>
              <p>
                Before the spacesuit, there was a kid in a striped shirt raising
                his hand in class. He wanted to be an astronaut.
              </p>
              <button className="story-link" onClick={() => openTape(2, true)}>
                Play Mateo’s backstory <small>0:59</small>
              </button>
            </div>
          </div>
        </section>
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
                    <button onClick={() => openTape(i, true)}>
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
