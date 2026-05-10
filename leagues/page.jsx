"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { STARTING_BANK, createLeague, deleteLeague, formatMoney, getLeagues } from "../../lib/game";

export default function LeaguesPage() {
  const [leagues, setLeagues] = useState([]);
  const [name, setName] = useState("");

  function refresh() {
    setLeagues(getLeagues());
  }

  useEffect(() => {
    refresh();
  }, []);

  function makeSolo() {
    const league = createLeague(name.trim() || "One Player Mode", "solo");
    setName("");
    refresh();
    window.location.href = `/leagues/${league.id}`;
  }

  function makeLocalMulti() {
    const league = createLeague(name.trim() || "Local Multiplayer League", "local_multiplayer");
    setName("");
    refresh();
    window.location.href = `/leagues/${league.id}`;
  }

  function removeLeague(id) {
    if (!confirm("Delete this league from this device?")) return;
    deleteLeague(id);
    refresh();
  }

  return (
    <main className="page">
      <Link href="/" className="back">← Home</Link>

      <h1>Your Leagues</h1>

      <section className="card">
        <strong>Starting Bank</strong>
        <div className="money">{formatMoney(STARTING_BANK)}</div>
        <p className="small">This version saves on this device/browser.</p>
      </section>

      <section className="grid">
        <input
          placeholder="League name, optional"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />

        <button onClick={makeSolo}>🎮 Create One Player Mode</button>
        <button onClick={makeLocalMulti}>👥 Create Local Multiplayer League</button>
      </section>

      {leagues.length === 0 ? (
        <section className="card" style={{ marginTop: 16 }}>
          <strong>No leagues yet</strong>
          <p className="small">Create one above and it will open immediately.</p>
        </section>
      ) : (
        <section className="list">
          {leagues.map((league) => (
            <div className="row" key={league.id}>
              <Link href={`/leagues/${league.id}`}>
                <strong>{league.name}</strong>
                <div className="small">
                  {league.mode === "solo" ? "One Player Mode" : "Local Multiplayer"} · {league.roster.length} drafted
                </div>
                <div className="small">Bank: {formatMoney(league.bank)}</div>
                <span className="badge">Draft: {league.draftStatus.replace("_", " ")}</span>
              </Link>

              <button className="danger" style={{ marginTop: 10 }} onClick={() => removeLeague(league.id)}>
                Delete League
              </button>
            </div>
          ))}
        </section>
      )}
    </main>
  );
}