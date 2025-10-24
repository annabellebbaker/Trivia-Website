// src/firebase.js
import { initializeApp } from "firebase/app";
import { getDatabase, ref, set, onValue } from "firebase/database";
const firebaseConfig = {
  /* your config from Firebase console */
};
const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);

// src/App.js (logic example)
import { db } from "./firebase";
import { ref, onValue, set } from "firebase/database";

function syncTeams(setTeams) {
  onValue(ref(db, "teams"), (snapshot) => {
    const teams = snapshot.val() || [];
    setTeams(teams);
  });
}

function updateTeams(teams) {
  set(ref(db, "teams"), teams);
}

// In useEffect, call syncTeams(setTeams) to get live updates
// In AdminPanel, call updateTeams(newTeams) when scores change
