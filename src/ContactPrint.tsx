const frames = [
  ["speed", "IShowSpeed", "Surface camera"],
  ["caseoh", "CaseOh", "Memorial service"],
  ["kreek", "KreekCraft", "Cabin photograph"],
  ["joe", "Trader Joe", "Last transmission"],
  ["mateo", "Mateo O Algo", "Inside the ship"],
] as const;

export default function ContactPrint() {
  return <figure className="contact-print wrap">
    <figcaption><strong>Flight contact sheet</strong><time dateTime="2011-08-29">29 AUG 2011</time></figcaption>
    <div className="film-strip" aria-label="Crew portraits">
      {frames.map(([id, name]) => <div key={id}>
        <img src={'/archive/contact/' + id + '.webp'} alt="" loading="lazy" />
        <span>{name}</span>
      </div>)}
    </div>
    <div className="film-strip evidence-strip" aria-label="Mission stills">
      {frames.map(([id, , title]) => <div key={id}>
        <img src={'/archive/contact/' + id + '-still.webp'} alt={title} loading="lazy" />
      </div>)}
    </div>
  </figure>;
}
