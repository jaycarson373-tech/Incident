import { useState } from "react";
import { CA, tapes, X_URL } from "./config";

const crew = [
  [
    "CaseOh",
    "The survivor",
    "In the return broadcast, reporters crowd around the only astronaut to come home.",
    8,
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
    "Also credited as Forest Waldron. His voice appears in the early cut with Mateo, Speed and CaseOh.",
    0,
  ],
  [
    "Joe Bartolozzi",
    "The accused",
    "Two editors tell the betrayal differently. One blames Joe. The other takes his side.",
    3,
  ],
  [
    "Mateo O. Algo",
    "Before the flight",
    "The prequel follows the kid in the striped shirt who wanted to be an astronaut.",
    5,
  ],
] as const;

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Incident archive home">
      <span className="mark" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>{" "}
      INCIDENT ARCHIVE
    </a>
  );
}
function Photograph() {
  return (
    <figure className="photo">
      <div className="photo-edge">
        <img
          src="/archive/crew-print.webp"
          alt="Fan-made crew photograph showing five streamers together in spacesuits"
        />
      </div>
      <figcaption>
        <span>JUPITER EXPEDITION</span>
        <span>2011</span>
      </figcaption>
    </figure>
  );
}
function App() {
  const [selected, setSelected] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [failedTape, setFailedTape] = useState("");
  const [copyState, setCopyState] = useState("");
  const tape = tapes[selected];
  const original = "https://www.tiktok.com/@" + tape.by + "/video/" + tape.id;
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
        <Photograph />
      </main>
    );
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
            <a href="#manifest">Crew</a>
            <a href="#incident">$INCIDENT</a>
          </nav>
        </div>
      </header>
      <main>
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="intro">
              <div className="eyebrow">
                <b /> Fictional flight archive
              </div>
              <h1>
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
                The last recording starts with the crew talking over each other.
                Then someone sees the Keys.
              </p>
              <button className="play-main" onClick={() => openTape(0, true)}>
                <span aria-hidden="true">▶︎</span> Play the black box{" "}
                <small>1:59</small>
              </button>
            </div>
            <div className="evidence">
              <Photograph />
              <div className="photo-label">
                <span>FIG. 01</span> Crew photograph, before departure.
              </div>
            </div>
          </div>
        </section>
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
                      aria-label={tape.title + " by @" + tape.by}
                      controls
                      playsInline
                      autoPlay
                      onError={() => setFailedTape(tape.id)}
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
                      This tape could not load. Open the original below.
                    </p>
                  )}
                  <a href={original} target="_blank" rel="noreferrer">
                    Original edit by @{tape.by}
                  </a>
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
                        <small>@{t.by}</small>
                      </span>
                      <span className="duration">{t.duration}</span>
                    </button>
                  </li>
                ))}
              </ol>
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
              The edits cast five familiar faces. This collection follows the
              version with CaseOh as the sole survivor.
            </p>
            <div className="manifest-grid" id="crew">
              <figure className="report">
                <img
                  src="/archive/return.jpg"
                  loading="lazy"
                  alt="Mock news broadcast showing CaseOh alone in a spacesuit after the mission"
                />
                <figcaption>
                  FIG. 02 &nbsp; The return broadcast. Fan image by @lez_az.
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
            <a href="https://knowyourmeme.com/editorials/see-the-winner-of-november-2026s-meme-of-the-month">
              Meme history
            </a>
            <a href={X_URL}>@jupiteronpf on X</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
export default App;
