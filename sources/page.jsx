import Link from "next/link";

const sources = [
  ["WWE.com", "Official Results", "Primary", "Official match winners, title changes, appearances, PLE cards."],
  ["Wrestling Inc", "News + Live Coverage", "Secondary", "Promo notes, crowd reactions, rivalry developments, segment coverage."],
  ["Ringside News", "News + Rumors", "Secondary", "Momentum context, storyline buzz, internet reaction."]
];

export default function SourcesPage() {
  return (
    <main className="page">
      <Link href="/" className="back">← Home</Link>

      <h1>Live Result Sources</h1>

      <div className="card">
        <strong>Commissioner Review</strong>
        <p className="small">
          Future scoring should suggest results from these sources, then let you approve them before scores finalize.
        </p>
      </div>

      <section className="list">
        {sources.map((source) => (
          <div className="row" key={source[0]}>
            <strong>{source[0]}</strong>
            <div className="small">{source[1]}</div>
            <span className="badge">{source[2]}</span>
            <div className="small" style={{ marginTop: 10 }}>{source[3]}</div>
          </div>
        ))}
      </section>
    </main>
  );
}