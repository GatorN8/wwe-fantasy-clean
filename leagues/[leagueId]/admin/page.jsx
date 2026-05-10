import Link from "next/link";

export default function AdminPage({ params }) {
  return (
    <main className="page">
      <Link href={`/leagues/${params.leagueId}`} className="back">← League</Link>
      <h1>Show Input</h1>

      <div className="card">
        <p className="small">
          Scoring input will come next. For now, one-player mode, draft, cash, and roster are playable.
        </p>
      </div>
    </main>
  );
}