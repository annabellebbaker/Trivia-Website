import React, { useState } from "react";
import Scoreboard from "./Scoreboard";
import AdminPanel from "./AdminPanel";

const initialTeams = [
  { name: "Team 1", score: 500 },
  { name: "Team 2", score: 400 },
  { name: "Team 3", score: 300 },
  { name: "Team 4", score: 200 },
  { name: "Team 5", score: 100 },
];

function App() {
  const [teams, setTeams] = useState(initialTeams);

  // Detect admin view via URL (e.g., ?admin=true)
  const isAdmin = window.location.search.includes("admin=true");

  return (
    <div>
      {isAdmin ? (
        <AdminPanel teams={teams} setTeams={setTeams} />
      ) : (
        <Scoreboard teams={teams} />
      )}
    </div>
  );
}

export default App;
