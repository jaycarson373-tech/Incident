import { useCallback, useEffect, useRef, useState } from "react";

const visitKey = "incident.opening.seen";

export function shouldOpenTape() {
  if (location.hash && location.hash !== "#top") return false;
  try { return sessionStorage.getItem(visitKey) !== "yes"; } catch { return true; }
}

export default function OpeningTape({ onClose }: { onClose: () => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const [stage, setStage] = useState<"warning" | "tape">("warning");
  const [muted, setMuted] = useState(true);
  const [issue, setIssue] = useState<"blocked" | "load" | null>(null);
  const [automatic, setAutomatic] = useState(false);

  const leave = useCallback(() => {
    video.current?.pause();
    try { sessionStorage.setItem(visitKey, "yes"); } catch { /* Storage may be disabled. */ }
    onClose();
  }, [onClose]);

  const play = useCallback(async (withSound: boolean) => {
    const reel = video.current;
    if (!reel) return;
    if (reel.error) reel.load();
    reel.muted = !withSound;
    setMuted(reel.muted);
    setIssue(null);
    setStage("tape");
    try { await reel.play(); } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setIssue(reel.error ? "load" : "blocked");
    }
  }, []);

  useEffect(() => {
    if (stage !== "warning") return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;
    const schedule = () => {
      clearTimeout(timer);
      const allowed = !document.hidden && !motion.matches;
      setAutomatic(allowed);
      if (allowed) timer = window.setTimeout(() => void play(false), 8500);
    };
    schedule();
    motion.addEventListener("change", schedule);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      clearTimeout(timer);
      motion.removeEventListener("change", schedule);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [stage, play]);

  useEffect(() => {
    const escape = (e: KeyboardEvent) => { if (e.key === "Escape" && !document.fullscreenElement) leave(); };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [leave]);

  const warning = stage === "warning";
  return <main className="screening" aria-label="The Jupiter Incident opening recording">
    <div className="screening-header">
      <div className="screening-brand"><img src="/brand/crew-mark.jpg" alt="" /> Incident archive</div>
      <button type="button" onClick={leave}>Skip to archive <span aria-hidden="true">↗</span></button>
    </div>
    <div className="projection" data-warning={warning}>
      {warning && <div className="warning-slate">
        <div className="slate-label"><i aria-hidden="true" /> Viewer warning</div>
        <h1>This recording may be <br /><em>uncomfortable to watch.</em></h1>
        <p>Distressed voices and sudden screams on the cabin microphone.</p>
        <button className="sound-action" onClick={() => void play(true)}>Play with sound</button>
        {automatic && <small>The tape will start muted.</small>}
      </div>}
      <video ref={video} hidden={warning} playsInline controls muted={muted} preload="metadata"
        aria-label="Opening reel, the black box and the case against Joe"
        src="/archive/opening-reel.mp4" poster="/archive/7712999362535771414.webp"
        onVolumeChange={e => setMuted(e.currentTarget.muted)} onEnded={leave}
        onError={() => setIssue("load")}>
        <track default kind="captions" srcLang="en" label="English" src="/archive/opening-reel.en.vtt" />
      </video>
    </div>
    <div className="screening-footer">
      <div><small>Jupiter expedition / 2011</small><strong>Opening reel · Two recovered tapes</strong></div>
      {!warning && (issue ? <div className="screening-retry"><span role="status">{issue === "blocked" ? "Tap to start the tape." : "The tape couldn’t load."}</span><button onClick={() => void play(true)}>{issue === "blocked" ? "Play with sound" : "Retry"}</button></div> :
        muted ? <button onClick={() => void play(true)}>Turn sound on</button> : <span className="sound-status">Sound on</span>)}
    </div>
  </main>;
}
