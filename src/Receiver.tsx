import { useState } from "react";
import { KEYS_TAPE_ID, tapes } from "./config";

const channels = [
  { dial: 211, title: "Cabin microphone", still: "/archive/stills/cabin.jpg", line: "Four faces crowd the camera. Someone is holding it.", tape: tapes[0].id },
  { dial: 246, title: "Keys O Algo", still: "/archive/stills/cockpit.jpg", line: "Look through the glass, just above Mateo’s head.", tape: KEYS_TAPE_ID },
  { dial: 278, title: "Return broadcast", still: "/archive/return.jpg", line: "The cameras waited for five. Count who stepped out.", tape: tapes[4].id },
];
// The three simulated carriers share their tuning positions with the dial.
const trace = Array.from({ length: 501 }, (_, x) => {
  const frequency = 200 + x * 90 / 500;
  const envelope = channels.reduce((sum, item) => sum + 42 * Math.exp(-((frequency - item.dial) ** 2) / 3), 0);
  const height = (3 + envelope) * (.66 + .34 * Math.cos(x * 1.9)) + 2 * Math.sin(x * .7);
  return x + "," + (67 - height).toFixed(1);
}).join(" ");
const mhz = (value: number) => (value / 10).toFixed(1);

export default function Receiver({ onPlay }: { onPlay: (id: string) => void }) {
  const [dial, setDial] = useState(200);
  const [found, setFound] = useState<number[]>([]);
  const channel = channels.find(item => Math.abs(item.dial - dial) <= 1);
  function tune(value: number) {
    setDial(value);
    const lock = channels.find(item => Math.abs(item.dial - value) <= 1);
    if (lock) setFound(previous => previous.includes(lock.dial) ? previous : [...previous, lock.dial]);
  }
  function seek() {
    tune((channels.find(item => item.dial > dial + 1) ?? channels[0]).dial);
  }

  return <section id="receiver" aria-labelledby="receiver-heading" className="receiver-section">
    <div className="wrap receiver-grid">
      <div className="receiver-story">
        <div className="eyebrow"><b /> Shortwave receiver</div>
        <h2 id="receiver-heading">Someone left <br />the radio on.</h2>
        <p>Three transmissions survived the flight. Turn the dial until the picture clears.</p>
        <div className="signal-log" aria-label={found.length + " of 3 signals recovered"}>
          {channels.map((item, index) => <span key={item.dial} data-found={found.includes(item.dial)}>{found.includes(item.dial) ? mhz(item.dial) : '— —'}<small>CH 0{index + 1}</small></span>)}
        </div>
      </div>
      <div className="receiver-set">
        <div className="receiver-screen" data-locked={Boolean(channel)}>
          {channel && <img key={channel.dial} src={channel.still} alt="" />}
          {!channel && <svg className="signal-trace" viewBox="0 0 500 80" preserveAspectRatio="none" aria-hidden="true">
            <defs><pattern id="scope-grid" width="25" height="16" patternUnits="userSpaceOnUse"><path d="M25 0H0V16" fill="none" stroke="#9fa78b" strokeOpacity=".24" /></pattern></defs>
            <rect width="500" height="80" fill="url(#scope-grid)" />
            <polyline points={trace} fill="none" stroke="#cca976" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
            <line x1={(dial-200)*500/90} x2={(dial-200)*500/90} y1="0" y2="80" stroke="#ffe0a4" strokeDasharray="3 3" />
          </svg>}
          <div className="receiver-readout" aria-live="polite" aria-atomic="true">
            <small>{channel ? "Signal locked" : "Between signals"}</small>
            <strong>{channel?.title ?? "Carrier noise"}</strong>
            {channel && <p>{channel.line}</p>}
          </div>
          {channel && <button className="receive-play" onClick={() => onPlay(channel.tape)}>Play recording</button>}
        </div>
        <div className="dial-block">
          <label htmlFor="receiver-dial">Tuning <output htmlFor="receiver-dial">{mhz(dial)} <small>MHz</small></output></label>
          <input id="receiver-dial" type="range" min="200" max="290" value={dial} aria-valuetext={mhz(dial) + " megahertz"} onChange={event => tune(Number(event.target.value))} />
          <div className="dial-scale" aria-hidden="true"><span>20</span><span>23</span><span>26</span><span>29</span></div>
          <button className="seek" onClick={seek}>Seek next signal <span aria-hidden="true">→</span></button>
        </div>
      </div>
      {found.length === 3 && <details className="return-file"><summary>Open the return file</summary><div>
        <figure><img loading="lazy" src="/archive/stills/portrait.jpg" alt="Five astronauts in their pre-flight portrait" /><figcaption>Before departure</figcaption></figure>
        <figure><img loading="lazy" src="/archive/return.jpg" alt="CaseOh alone at the press conference" /><figcaption>After landing</figcaption></figure>
      </div></details>}
    </div>
  </section>;
}
