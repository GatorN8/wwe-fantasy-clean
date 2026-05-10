"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { formatMoney, getLeague } from "../../../../lib/game";

export default function RosterPage({ params }) {
  const [league, setLeague] = useState(null);

  useEffect(() => {
    setLeague(getLeague(params.leagueId));
  }, [params.leagueId]);

  if (!league) {
    return (
      <main className="page">
        <Link href="/leagues" className="back">← Leagues</Link>
        <h1>League not found</h1>
      </main>
    );
  }

  return (
    <main className="page">
      <Link href={`/leagues/${league.id}`} className="back">← League</Link>

      <h1>Your Roster</h1>

      <section className="card">
        <strong>Bank Remaining</strong>
        <div className="money">{formatMoney(league.bank)}</div>
      </section>

      {league.roster.length === 0 ? (
        <section className="card" style={{ marginTop: 16 }}>
          <strong>No one drafted yet</strong>
          <p className="small">Go to the draft page and pick your first wrestler.</p>
        </section>
      ) : (
        <section className="list">
          {league.roster.map((wrestler) => (
            <div className="row" key={wrestler.id}>
              <strong>{wrestler.name}</strong>
              <div className="small">Owner: {wrestler.owner}</div>
              <div className="small">Rating: {wrestler.rating} · {wrestler.brand}</div>
              <div className="small">Salary: {formatMoney(wrestler.salary)}</div>
            </div>
          ))}
        </section>
      )}
    </main>
  );
}