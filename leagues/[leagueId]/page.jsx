"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { formatMoney, getLeague, resetDraft, updateLeague } from "../../../lib/game";

export default function LeagueDetailPage({ params }) {
  const [league, setLeague] = useState(null);

  function load() {
    setLeague(getLeague(params.leagueId));
  }

  useEffect(() => {
    load();
  }, [params.leagueId]);

  function setStatus(status) {
    if (!league) return;
    updateLeague({ ...league, draftStatus: status });
    load();
  }

  function reset() {
    if (!confirm("Reset this draft? This clears your roster and restores your $250M bank.")) return;
    resetDraft(params.leagueId);
    load();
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
      <Link href="/leagues" className="back">← Leagues</Link>

      <section className="card">
        <div className="small">{league.mode === "solo" ? "One Player Mode" : "Local Multiplayer"}</div>
        <h1>{league.name}</h1>
        <div className="money">{formatMoney(league.bank)}</div>
        <span className="badge">Draft: {league.draftStatus.replace("_", " ")}</span>
      </section>

      <section className="grid">
        {league.draftStatus === "not_started" && (
          <button onClick={() => setStatus("in_progress")}>Start Draft</button>
        )}

        {league.draftStatus === "in_progress" && (
          <>
            <Link className="button-card gold" href={`/leagues/${league.id}/draft`}>
              Continue Draft
            </Link>

            <button onClick={() => setStatus("complete")}>Mark Draft Complete</button>
          </>
        )}

        {league.draftStatus === "complete" && (
          <>
            <Link className="button-card" href={`/leagues/${league.id}/roster`}>
              View Roster
            </Link>

            <Link className="button-card" href={`/leagues/${league.id}/admin`}>
              Show Input
            </Link>
          </>
        )}

        <button className="danger" onClick={reset}>Reset Draft</button>
      </section>

      <section className="card" style={{ marginTop: 16 }}>
        <strong>Roster count</strong>
        <p className="small">{league.roster.length} wrestler(s) drafted so far.</p>
      </section>
    </main>
  );
}