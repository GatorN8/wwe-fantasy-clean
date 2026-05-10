import Link from "next/link";

export default function Home() {
  return (
    <main className="page">
      <section className="card">
        <div className="small">Clean playable version</div>
        <h1 style={{ fontSize: 34, lineHeight: 1.05, margin: "10px 0" }}>
          WWE Fantasy League
        </h1>
        <p className="small">
          No login. No Supabase. Create a one-player league, draft WWE stars, and manage a $250M fantasy bank.
        </p>
      </section>

      <section className="grid">
        <Link className="button-card gold" href="/leagues">
          🎮 Start Playing
        </Link>

        <Link className="button-card" href="/sources">
          📡 Live Result Sources
        </Link>
      </section>
    </main>
  );
}