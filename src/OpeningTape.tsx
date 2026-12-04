import { useCallback, useEffect, useRef, useState } from "react";

const visitKey = "incident.title-film.seen";
export function shouldOpenTape() {
  if (location.hash && location.hash !== "#top") return false;
  try { return sessionStorage.getItem(visitKey) !== "yes"; } catch { return true; }
}

export default function OpeningTape({ onClose }: { onClose: (ended: boolean) => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [action, setAction] = useState("Turn sound on");
  const close = useCallback((ended: boolean) => {
    video.current?.pause();
    try { sessionStorage.setItem(visitKey, "yes"); } catch { /* Private browsing */ }
    onClose(ended);
  }, [onClose]);

  useEffect(() => {
    const reel = video.current;
    if (!reel) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setAction("Play film");
      return;
    }
    void reel.play().catch((err: DOMException) => {
      if (err.name !== "AbortError") setAction("Play film");
    });
  }, []);

  useEffect(() => {
    const escape = (e: KeyboardEvent) => { if (e.key === "Escape" && !document.fullscreenElement) close(false); };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [close]);

  async function enableSound() {
    const reel = video.current;
    if (!reel) return;
    if (reel.error) reel.load();
    reel.muted = false;
    try { await reel.play(); setAction("Turn sound on"); }
    catch { setAction("Retry playback"); }
  }

  return <main className="screening" aria-label="The Jupiter Incident opening film">
    <div className="screening-header">
      <div className="screening-brand"><img src="/brand/crew-mark.jpg" alt="" /> Incident archive</div>
      <button type="button" onClick={() => close(false)}>Skip to archive <span aria-hidden="true">↗</span></button>
    </div>
    <div className="projection">
      <video ref={video} playsInline controls muted={muted} preload="auto"
        aria-label="Jupiter 2011 Incident, opening film" src="/archive/incident-intro.mp4" poster="/archive/incident-intro.jpg"
        onVolumeChange={e => setMuted(e.currentTarget.muted)} onEnded={() => close(true)}
        onError={() => setAction("Retry playback")} />
    </div>
    <div className="screening-footer">
      <div><small>Jupiter expedition / 2011</small><strong>Opening film</strong></div>
      {muted || action !== "Turn sound on" ? <button onClick={() => void enableSound()}>{action}</button> : <span className="sound-status">Sound on</span>}
    </div>
  </main>;
}
