import { useEffect, useRef, useState } from "react";

const prefKey = "incident.music.off";
function musicAllowed() {
  try { return sessionStorage.getItem(prefKey) !== "yes"; } catch { return true; }
}

export default function ArchiveMusic({ afterFilm, tapePlaying }: { afterFilm: boolean; tapePlaying: boolean }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [enabled, setEnabled] = useState(() => afterFilm && musicAllowed());
  const [needsTap, setNeedsTap] = useState(false);
  const [audible, setAudible] = useState(false);

  useEffect(() => {
    const song = audio.current;
    if (!song) return;
    let current = true;
    const sync = () => {
      if (!enabled || tapePlaying || document.hidden) { song.pause(); return; }
      song.volume = .24;
      void song.play().catch((err: DOMException) => {
        if (current && err.name !== "AbortError") setNeedsTap(true);
      });
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => { current = false; song.pause(); document.removeEventListener("visibilitychange", sync); };
  }, [enabled, tapePlaying]);

  function toggle() {
    const next = needsTap || !enabled;
    try { sessionStorage.setItem(prefKey, next ? "no" : "yes"); } catch { /* Private browsing */ }
    setEnabled(next);
    setNeedsTap(false);
    if (next && !tapePlaying && audio.current) {
      const song = audio.current;
      song.volume = .24;
      if (song.error) song.load();
      void song.play().catch((err: DOMException) => { if (err.name !== "AbortError") setNeedsTap(true); });
    }
  }
  return <>
    <audio ref={audio} src="/archive/incident-theme.m4a" loop preload="none"
      onPlaying={() => { setAudible(true); setNeedsTap(false); }} onPause={() => setAudible(false)} />
    <button type="button" className="archive-music" onClick={toggle} aria-pressed={enabled && !needsTap}
      title={enabled && tapePlaying ? "Music resumes after the recording" : undefined}>
      {audible ? "Mute music" : enabled && tapePlaying && !needsTap ? "Music on hold" : "Play music"}
    </button>
  </>;
}
