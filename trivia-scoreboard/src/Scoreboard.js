    import React from "react";

export default function Scoreboard({ teams }) {
  return (
    <div>
      <h1>&lt;trivia/&gt;</h1>
      <h2>Teams:</h2>
      <ul>
        {teams.map(team =>
          <li key={team.name}>
            {team.name} — {team.score}
          </li>
        )}
      </ul>
    </div>
  );
}
