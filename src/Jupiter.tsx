import { useEffect, useRef, useState } from "react";

function Key({ x, y, delay, angle }: { x: number; y: number; delay: string; angle: number }) {
  return <g transform={`translate(${x} ${y}) rotate(${angle})`}>
    <g className="drifting-key" style={{ animationDelay: delay }}>
      <use href="#archive-key" />

    </g>
  </g>;
}

export function Jupiter({ onPlay }: { onPlay: () => void }) {
  const scene = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduce, setReduce] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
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
  return <figure ref={scene} className="orbit-plate" data-moving={visible && !paused && !reduce}>
    <div className="orbit-visual">
      <div className="planet-limb" role="img" aria-label="Jupiter’s rotating cloud bands with three brass keys in orbit"><div className="jovian-clouds" /></div>
      <svg viewBox="0 0 600 350" aria-hidden="true">
        <defs><linearGradient id="key-metal" x2=".3" y2="1"><stop stopColor="#fff1bd"/><stop offset=".45" stopColor="#e5af6c"/><stop offset="1" stopColor="#965631"/></linearGradient>
          <clipPath id="key-face"><ellipse cx="0" cy="-7" rx="10" ry="9.5"/></clipPath>
          <g id="archive-key">
            <path d="M-3 1h6v19H0v-3h-4v-4h4v-3h-3Z" fill="url(#key-metal)" stroke="#e9be75" strokeWidth=".7"/>
            <ellipse cy="-7" rx="10.8" ry="10.3" fill="url(#key-metal)"/>
            <g clipPath="url(#key-face)"><image href="/archive/stills/surface.jpg" x="-67" y="-19" width="115" height="64.5"/></g>
            <circle cy="-18.5" r="2.5" fill="none" stroke="#ce9d56" strokeWidth="2"/>
          </g></defs>
        <ellipse cx="300" cy="178" rx="244" ry="61" transform="rotate(-17 300 178)" fill="none" stroke="#c79562" strokeWidth=".9" strokeDasharray="2 6" opacity=".65"/>
        <Key x={83} y={242} angle={-27} delay="-1s"/><Key x={478} y={93} angle={20} delay="-4s"/><Key x={409} y={199} angle={-51} delay="-7s"/>
      </svg>
      {!reduce && <button type="button" className="spin-toggle" aria-label={paused ? "Resume Jupiter rotation" : "Pause Jupiter rotation"} onClick={() => setPaused(!paused)}>
        <svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true">{paused ? <path d="M6 3l10 7-10 7z" fill="currentColor"/> : <path d="M7 4v12m6-12v12" stroke="currentColor" strokeWidth="3"/>}</svg>
      </button>}
    </div>
    <figcaption className="key-caption"><div><small>Keys O Algo</small><strong>Keys, keys, keys.</strong></div>
      <button type="button" onClick={onPlay} aria-label="Play Keys O Algo"><svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true"><path d="M1 1l10 6-10 6Z" fill="currentColor"/></svg>Play tape</button>
    </figcaption>
  </figure>;
}
