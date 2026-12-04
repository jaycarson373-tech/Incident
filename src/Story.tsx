import { useEffect, useRef, useState } from "react";
import { chapters, type Chapter } from "./config";

export function jumpToChapter(id: string) {
  const video = document.getElementById("film-" + id) as HTMLVideoElement | null;
  if (!video) return;
  video.closest("article")?.scrollIntoView({ block: "center", behavior: "instant" });
  video.focus({ preventScroll: true });
  void video.play().catch(() => {});
}

type SceneProps = {
  chapter: Chapter;
  index: number;
  sound: boolean;
  setSound: (sound: boolean) => void;
  continuous: boolean;
  setContinuous: (enabled: boolean) => void;
  onEnd: (video: HTMLVideoElement, index: number) => void;
};

function Scene({ chapter, index, sound, setSound, continuous, setContinuous, onEnd }: SceneProps) {
  const video = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const [playing,setPlaying] = useState(false);
  const [elapsed,setElapsed] = useState(0);
  const [duration,setDuration] = useState(0);
  const clock = (n: number) => Math.floor(n/60) + ":" + String(Math.floor(n%60)).padStart(2, "0");
  function togglePlay() {
    const reel = video.current;
    if (!reel) return;
    if (!reel.paused) { reel.pause(); return; }
    if (failed) reel.load();
    void reel.play().catch((error: DOMException) => { if (error.name !== "AbortError") setFailed(true); });
  }
  async function fullscreen() {
    const reel = video.current as (HTMLVideoElement & {webkitEnterFullscreen?: () => void}) | null;
    if (!reel) return;
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (document.fullscreenEnabled) await reel.closest("figure")?.requestFullscreen();
      else reel.webkitEnterFullscreen?.();
    } catch { reel.controls = true; }
  }
  function toggleSound() {
    const reel = video.current;
    if (!reel) return;
    reel.muted = sound;
    setSound(!sound);
    if (reel.paused) void reel.play().catch(() => {});
  }
  return <article className="scene" id={"chapter-" + chapter.id} aria-labelledby={"title-" + chapter.id}>
    <img className="scene-negative" src={"/archive/" + chapter.art} loading="lazy" alt="" />
    <div className="scene-layout wrap">
      <div className="scene-prose">
        <small>Chapter {String(index + 1).padStart(2, "0")} / {chapter.when}</small>
        <h2 id={"title-" + chapter.id}>{chapter.title}</h2>
        <p>{chapter.line}</p>
      </div>
      <figure className="scene-frame">
        <video ref={video} id={"film-" + chapter.id} aria-label={chapter.title}
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onClick={togglePlay}
          onTimeUpdate={e=>setElapsed(e.currentTarget.currentTime)} onDurationChange={e=>setDuration(Number.isFinite(e.currentTarget.duration) ? e.currentTarget.duration : 0)}
          playsInline muted={!sound} preload="none"
          poster={"/archive/" + chapter.id + ".webp"} src={"/tapes/" + chapter.id + ".mp4"}
          onEnded={e => {setPlaying(false);onEnd(e.currentTarget, index);}}
          onLoadedData={() => setFailed(false)} onError={() => setFailed(true)} />
        <div className="tape-transport" role="group" aria-label={chapter.title + " playback"}>
          <button type="button" aria-label={(failed ? "Retry" : playing ? "Pause" : "Play") + " " + chapter.title} onClick={togglePlay}>
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">{playing ? <path d="M5 2v12m6-12v12" stroke="currentColor" strokeWidth="3"/> : <path d="M3 2l11 6-11 6z" fill="currentColor"/>}</svg>
          </button>
          <span>{clock(elapsed)}</span>
          <input type="range" aria-label={"Seek "+chapter.title} aria-valuetext={clock(elapsed)} min="0" max={duration || 1} step="0.1"
            disabled={!duration} value={Math.min(elapsed,duration)} onChange={e=>{if(video.current) video.current.currentTime=Number(e.target.value);}}/>
          <span>{duration ? clock(duration) : "–:––"}</span>
          <button type="button" aria-label={"Fullscreen "+chapter.title} onClick={fullscreen}><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M2 6V2h4m4 0h4v4m0 4v4h-4m-4 0H2v-4" fill="none" stroke="currentColor" strokeWidth="1.5"/></svg></button>
        </div>
        <figcaption>
          <div className="scene-switches">
            <label><input type="checkbox" checked={continuous} onChange={e=>setContinuous(e.target.checked)} /> Auto-next</label>
            {failed
              ? <button onClick={() => { video.current?.load(); void video.current?.play().catch(() => {}); }}>Retry clip</button>
              : <button type="button" aria-pressed={sound} onClick={toggleSound}>{sound ? "Mute clips" : "Listen to clips"}</button>}
          </div>
        </figcaption>
      </figure>
    </div>
  </article>;
}

export default function Story({ onPlayback }: { onPlayback: (playing: boolean) => void }) {
  const root = useRef<HTMLElement>(null);
  const selected = useRef<HTMLVideoElement | undefined>(undefined);
  const [sound, setSound] = useState(true);
  const [continuous, setContinuous] = useState(false);
  useEffect(() => {
    const videos = [...(root.current?.querySelectorAll("video") ?? [])];
    const ratios = new Map<HTMLVideoElement, number>();
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    function sync() {
      const next = document.hidden ? undefined : videos.reduce<HTMLVideoElement | undefined>((best, video) => {
        const ratio = ratios.get(video) ?? 0;
        return ratio >= .45 && (!best || ratio > (ratios.get(best) ?? 0)) ? video : best;
      }, undefined);
      if (next === selected.current) return;
      videos.forEach(video => { if (video !== next) video.pause(); });
      selected.current = next;
      if (next && !motion.matches) {
        void next.play().catch((error: DOMException) => {
          if (selected.current !== next || error.name !== "NotAllowedError" || next.muted) return;
          next.muted = true;
          setSound(false);
          void next.play().catch(() => {});
        });
      }
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => ratios.set(entry.target as HTMLVideoElement, entry.intersectionRatio));
      sync();
    }, { threshold: [0, .1, .25, .45, .6, .75, .9, 1] });
    videos.forEach(video => observer.observe(video));
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      videos.forEach(video => video.pause());
      selected.current = undefined;
    };
  }, []);

  function report() {
    const playing = [...(root.current?.querySelectorAll("video") ?? [])].some(v => !v.paused && !v.ended && !v.error);
    onPlayback(playing);
  }
  function finish(video: HTMLVideoElement, index: number) {
    report();
    const next = chapters[index + 1];
    if (continuous && next && !document.hidden && !document.fullscreenElement && selected.current === video) jumpToChapter(next.id);
  }
  return <section ref={root} id="recordings" className="story-film" aria-label={`The story in ${chapters.length} chapters`}
    onPlayCapture={e => {
      root.current?.querySelectorAll("video").forEach(v => { if (v !== e.target) v.pause(); });
      report();
    }}
    onPauseCapture={report} onErrorCapture={report}
    onVolumeChangeCapture={e => {
      if (e.target instanceof HTMLVideoElement && selected.current === e.target) setSound(!e.target.muted);
    }}>
    {chapters.map((chapter, index) => <Scene key={chapter.id} chapter={chapter} index={index} sound={sound}
      setSound={setSound} continuous={continuous} setContinuous={setContinuous} onEnd={finish} />)}
  </section>;
}
