import { useRef, useState } from "react";

const frames = [
  { id: "cockpit", title: "At the cockpit glass", alt: "Four astronauts recoil as giant brass keys with faces appear outside the cockpit, with Jupiter behind them." },
  { id: "pursuit", title: "One runner, three keys", alt: "A lone astronaut runs across a dusty surface as three gold keys follow." },
  { id: "surface", title: "The surface chase", alt: "Four crew members run toward the camera, throwing up dust as the face-shaped keys close in." },
  { id: "cabin", title: "Before the keys", alt: "Four astronauts lean into a smiling group selfie inside the cabin." },
  { id: "portrait", title: "The five who went", alt: "Five crew members in flight suits pose with their helmets in a formal studio portrait." },
];

export default function FlightPhotos() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const frame = frames[index];
  const step = (direction: number) => setIndex(i => (i + direction + frames.length) % frames.length);
  return <section className="flight-photos" id="photos" aria-labelledby="photos-title">
    <div className="wrap">
      <div className="photos-heading"><h2 id="photos-title">Flight photographs<span>.</span></h2><small>5 prints</small></div>
      <div className="contact-sheet">
        {frames.map((f,i) => <button type="button" key={f.id} className={'print print-'+f.id}
          aria-label={'Open photo: '+f.title} onClick={() => { setIndex(i); dialog.current?.showModal(); }}>
          <img src={'/archive/stills/'+f.id+'.jpg'} alt={f.alt} loading="lazy" />
          <span className="print-caption"><b>{f.title}</b><span aria-hidden="true">↗</span></span>
        </button>)}
      </div>
      <dialog className="print-viewer" ref={dialog} aria-labelledby="print-title"
        onKeyDown={e => {
          if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            e.preventDefault(); step(e.key === 'ArrowRight' ? 1 : -1);
          }
        }}>
        <div className="print-toolbar"><span>Flight photographs</span><button type="button" onClick={() => dialog.current?.close()}>Close</button></div>
        <img className="full-print" src={'/archive/stills/'+frame.id+'.jpg'} alt={frame.alt} />
        <div className="print-controls"><div aria-live="polite"><small>{index+1} / {frames.length}</small><h3 id="print-title">{frame.title}</h3></div>
          <button type="button" onClick={() => step(-1)} aria-label="Previous photograph">←</button>
          <button type="button" onClick={() => step(1)} aria-label="Next photograph">→</button></div>
      </dialog>
    </div>
  </section>;
}
