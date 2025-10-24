import React, { useState } from "react";

export default function AdminPanel({ teams, setTeams }) {
  const [selected, setSelected] = useState(0);
  const [points, setPoints] = useState("");

  function updateScore() {
    const updated = [...teams];
    updated[selected].score += Number(points);
    setTeams(updated);
    setPoints("");
  }

  return (
    <div>
      <h1>Admin Panel</h1>
      <label>
        Select Team:
        <select
          value={selected}
          onChange={(e) => setSelected(Number(e.target.value))}
        >
          {teams.map((team, idx) => (
            <option value={idx} key={team.name}>
              {team.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        Points to Add:
        <input
          type="number"
          value={points}
          onChange={(e) => setPoints(e.target.value)}
        />
      </label>
      <button onClick={updateScore}>Add Points</button>
      <h2>Current Scores:</h2>
      <ul>
        {teams.map((team) => (
          <li key={team.name}>
            {team.name} — {team.score}
          </li>
        ))}
      </ul>
    </div>
  );
}
