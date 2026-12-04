import { useEffect, useRef, useState } from "react";
import { chapters } from "./config";

export function jumpToChapter(id: string) {
  const video = document.getElementById("film-" + id) as HTMLVideoElement | null;
  if (!video) return;
  video.closest("article")?.scrollIntoView({ block: "center", behavior: "instant" });
  video.focus({ preventScroll: true });
  void video.play().catch(() => {});
}

export default function Story({ onAudible }: { onAudible: (id: string) => void }) {
  const root = useRef<HTMLElement>(null);
  const [sound, setSound] = useState(false);
  const [failed, setFailed] = useState<string[]>([]);
  useEffect(() => {
    const videos = [...(root.current?.querySelectorAll("video") ?? [])];
    const ratios = new Map<HTMLVideoElement, number>();
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let selected: HTMLVideoElement | undefined;
    function sync() {
      const next = document.hidden ? undefined : videos.reduce<HTMLVideoElement | undefined>((best, video) => {
        const ratio = ratios.get(video) ?? 0;
        return ratio >= .45 && (!best || ratio > (ratios.get(best) ?? 0)) ? video : best;
      }, undefined);
      if (next === selected) return;
      videos.forEach(video => { if (video !== next) video.pause(); });
      selected = next;
      if (next && !motion.matches) void next.play().catch(() => {});
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => ratios.set(entry.target as HTMLVideoElement, entry.intersectionRatio));
      sync();
    }, {threshold: [0,.1,.25,.45,.6,.75,.9,1]});
    videos.forEach(video => observer.observe(video));
    document.addEventListener("visibilitychange", sync);
    return () => {observer.disconnect(); document.removeEventListener("visibilitychange", sync); videos.forEach(video=>video.pause());};
  }, []);
  function report() {
    const current = Array.from(root.current?.querySelectorAll("video") ?? []).find(v => !v.paused && !v.ended && !v.muted && v.volume > 0);
    onAudible(current?.id ?? "");
  }
  return <section ref={root} id="recordings" className="story-film" aria-label="The story in eight chapters">
    {chapters.map((c,i) => <article className="scene" key={c.id} id={"chapter-"+c.id} aria-labelledby={"title-"+c.id}>
      <img className="scene-negative" src={"/archive/"+c.art} loading="lazy" alt="" />
      <div className="scene-layout wrap">
        <div className="scene-prose"><small>Chapter {String(i+1).padStart(2,"0")} / {c.when}</small>
          <h2 id={"title-"+c.id}>{c.title}</h2><p>{c.line}</p>
        </div>
        <figure className="scene-frame">
          <video id={"film-"+c.id} aria-label={c.title} controls playsInline muted={!sound} preload="none" poster={"/archive/"+c.id+".webp"} src={"/tapes/"+c.id+".mp4"}
            onPlay={event=>{root.current?.querySelectorAll("video").forEach(v=>{if(v!==event.currentTarget) v.pause()});report();}}
            onPause={report} onEnded={report} onVolumeChange={report}
            onLoadedData={()=>setFailed(prev=>prev.includes(c.id)?prev.filter(id=>id!==c.id):prev)}
            onError={()=>{report();setFailed(prev=>prev.includes(c.id)?prev:[...prev,c.id]);}} />
          <figcaption><span>{c.credit ? "TikTok · @" + c.credit : "TikTok · Mateo’s backstory"}</span>
            {failed.includes(c.id) ? <button onClick={()=>{const v=document.getElementById("film-"+c.id) as HTMLVideoElement;v.load();void v.play().catch(()=>{});}}>Retry clip</button> :
            <button type="button" aria-pressed={sound} onClick={()=>{
              const v=document.getElementById("film-"+c.id) as HTMLVideoElement;
              v.muted=sound;setSound(!sound);if(v.paused)void v.play().catch(()=>{});report();
            }}>{sound ? "Mute clips" : "Listen to clips"}</button>}
          </figcaption>
        </figure>
      </div>
    </article>)}
  </section>;
}
