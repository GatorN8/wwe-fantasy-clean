"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { WRESTLERS, draftWrestler, formatMoney, getLeague, salaryFromRating, weeklyIncomeFromRating } from "../../../../lib/game";

export default function DraftPage({ params }) {
  const [league, setLeague] = useState(null);
  const [message, setMessage] = useState("");

  function load() {
    setLeague(getLeague(params.leagueId));
  }

  useEffect(() => {
    load();
  }, [params.leagueId]);

  function draft(id) {
    try {
      draftWrestler(params.leagueId, id);
      setMessage("Drafted successfully.");
      load();
    } catch (error) {
      setMessage(error.message || "Could not draft.");
    }
  }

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

      <h1>Draft</h1>

      <section className="card">
        <strong>Available Bank</strong>
        <div className="money">{formatMoney(league.bank)}</div>
        <p className="small">Drafted: {league.roster.length}</p>
      </section>

      {message && <p className="small">{message}</p>}

      <section className="list">
        {WRESTLERS.map((wrestler) => {
          const owned = league.roster.some((item) => item.id === wrestler.id);
          const salary = salaryFromRating(wrestler.rating);

          return (
            <div className="row" key={wrestler.id}>
              <strong>{wrestler.name}</strong>
              <div className="small">
                Rating: {wrestler.rating} · {wrestler.brand} {wrestler.champion ? "· Champion" : ""}
              </div>
              <div className="small">Fantasy contract: {formatMoney(salary)}</div>
              <div className="small">Base weekly appearance income: {formatMoney(weeklyIncomeFromRating(wrestler.rating))}</div>

              <button disabled={owned || league.bank < salary} style={{ marginTop: 10 }} onClick={() => draft(wrestler.id)}>
                {owned ? "Already Drafted" : league.bank < salary ? "Not Enough Cash" : `Draft ${wrestler.name}`}
              </button>
            </div>
          );
        })}
      </section>
    </main>
  );
}