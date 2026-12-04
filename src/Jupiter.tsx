import { useEffect, useRef, useState } from "react";

const scenes = {
  orbit: { label: "Exterior / orbit", alt: "Three brass keys with human faces turn in front of Jupiter." },
  cockpit: { label: "Cockpit glass", alt: "The crew recoil as the keys approach their cockpit window." },
  chase: { label: "Surface camera", alt: "The five-person flight portrait gives way to a surface chase. Gold keys sweep past the camera." },
  survivor: { label: "Return broadcast", alt: "CaseOh faces the cameras on Earth after the expedition." },
};
const rotation = ["orbit", "cockpit", "chase"] as const;
const normalShots = rotation.length * 4;

function KeyCutout() {
  return <svg width="0" height="0" aria-hidden="true" focusable="false" className="key-definitions">
    <defs>
      <clipPath id="pursuit-key-edges">
        <path clipRule="evenodd" d="M180 22 Q190 5 208 8 Q225 7 233 22 L234 34 Q261 44 262 81 Q268 111 244 131 Q228 145 208 146 L206 160 L194 158 L192 170 L207 174 L202 192 L189 190 L186 199 L199 202 L193 217 L180 214 L176 230 L185 232 L179 242 L165 240 L159 251 L139 244 L159 140 Q129 128 123 104 Q113 81 128 54 Q145 25 180 22 Z M200 18 Q192 21 196 29 Q200 36 208 34 Q216 32 215 25 Q212 16 204 17 Z" />
      </clipPath>
      <symbol id="pursuit-key" viewBox="114 5 155 249">
        <image href="/archive/stills/pursuit.jpg" width="588" height="330" clipPath="url(#pursuit-key-edges)" />
      </symbol>
    </defs>
  </svg>;
}

export function Jupiter({ onPlay }: { onPlay: () => void }) {
  const scene = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduce, setReduce] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [shotNumber, setShotNumber] = useState(0);
  const shot = shotNumber === normalShots ? "survivor" : rotation[shotNumber % rotation.length];
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduce(motion.matches);
    let inView = false;
    const sync = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; sync(); });
    if (scene.current) observer.observe(scene.current);
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", sync);
    return () => { observer.disconnect(); motion.removeEventListener("change", update); document.removeEventListener("visibilitychange", sync); };
  }, []);
  return <figure ref={scene} className="orbit-plate" data-moving={visible && !paused && !reduce} data-shot={shot}>
    <KeyCutout />
    <div className="orbit-visual">
      <div className="exterior-shot" key={shotNumber} role="img" aria-label={scenes[shot].alt}
        onAnimationEnd={e => {
          if (e.target === e.currentTarget && e.animationName === "exterior-exposure") setShotNumber(n => (n + 1) % (normalShots + 1));
        }}>
        {shot === "orbit" ? <>
          <div className="planet-limb"><div className="jovian-clouds" /></div>
          <svg className="orbit-path" viewBox="0 0 600 350" aria-hidden="true"><ellipse cx="300" cy="178" rx="244" ry="61" transform="rotate(-17 300 178)" fill="none" stroke="#bc996c" strokeDasharray="2 6" opacity=".55"/></svg>
        </> : <img className="encounter-print" src={shot === "survivor" ? "/archive/return.jpg" : "/archive/stills/" + (shot === "chase" ? "surface" : "cockpit") + ".jpg"} alt="" />}
        {shot === "chase" && <img className="crew-before" src="/archive/stills/portrait.jpg" alt="" />}
        {shot !== "survivor" && ["near","mid","far"].map(depth =>
          <div key={depth} className={"encounter-key key-" + depth}><svg viewBox="0 0 155 249" aria-hidden="true"><use href="#pursuit-key" width="155" height="249" /></svg></div>)}
      </div>
      <span className="camera-id">{scenes[shot].label}</span>
      {!reduce && <button type="button" className="spin-toggle" aria-label={paused ? "Resume exterior animation" : "Pause exterior animation"} onClick={() => setPaused(v => !v)}>
        <svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true">{paused ? <path d="M6 3l10 7-10 7z" fill="currentColor"/> : <path d="M7 4v12m6-12v12" stroke="currentColor" strokeWidth="3"/>}</svg>
      </button>}
    </div>
    <figcaption className="key-caption"><div><small>Keys O Algo</small><strong>Keys, keys, keys.</strong></div>
      <button type="button" onClick={onPlay} aria-label="Play tape: The Survivor · CaseOh"><svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true"><path d="M1 1l10 6-10 6Z" fill="currentColor"/></svg>Play tape</button>
    </figcaption>
  </figure>;
}
