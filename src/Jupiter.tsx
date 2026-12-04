import { useEffect, useRef, useState } from "react";

function Key({ x, y, delay, angle }: { x: number; y: number; delay: string; angle: number }) {
  return <g transform={`translate(${x} ${y}) rotate(${angle})`}>
    <g className="drifting-key" style={{ animationDelay: delay }}>
      <path d="M-21-6 -16-11 -9-11 -4-6 -4 0 -10 6 -16 6 -21 1Z M-16-4 -13-7 -10-7 -8-5 -8-2 -12 2 -15 2 -17 0Z M-5-4H18V5H14V0H10V4H6V-1H-5Z" fillRule="evenodd" fill="url(#key-metal)" stroke="#fff0bd" strokeWidth=".65" />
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
        <defs><linearGradient id="key-metal" x2=".3" y2="1"><stop stopColor="#fff1bd"/><stop offset=".45" stopColor="#e5af6c"/><stop offset="1" stopColor="#965631"/></linearGradient></defs>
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
