import { useEffect, useState } from "react";
import { defaultQuests } from "./data/defaultQuests";
import {
  loadFromStorage,
  saveToStorage,
  STORAGE_KEYS,
} from "./utils/storage";

import Home from "./pages/Home";
import GenerateQuest from "./pages/GenerateQuest";
import QuestLibrary from "./pages/QuestLibrary";
import Journal from "./pages/Journal";
import Stats from "./pages/Stats";

function App() {
  const [currentPage, setCurrentPage] = useState("home");

  const [quests, setQuests] = useState(() =>
    loadFromStorage(STORAGE_KEYS.quests, defaultQuests)
  );

  const [questLogs, setQuestLogs] = useState(() =>
    loadFromStorage(STORAGE_KEYS.questLogs, [])
  );

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.quests, quests);
  }, [quests]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.questLogs, questLogs);
  }, [questLogs]);

function handleAddQuest(newQuest) {
  setQuests((currentQuests) => [newQuest, ...currentQuests]);
}


function handleDeleteQuest(questId) {
  const confirmed = window.confirm(
    "¿Seguro que quieres eliminar este side quest? Esta acción lo quitará de tu biblioteca, pero no borrará tus registros del Journal."
  );

  if (!confirmed) return;

  setQuests((currentQuests) =>
    currentQuests.filter((quest) => quest.id !== questId)
  );
}

  function handleCompleteQuest(logEntry) {
    setQuestLogs((currentLogs) => [...currentLogs, logEntry]);

    setQuests((currentQuests) =>
      currentQuests.map((quest) => {
        if (quest.id !== logEntry.questId) {
          return quest;
        }

        return {
          ...quest,
          timesCompleted: quest.timesCompleted + 1,
          isActive: logEntry.repeatAgain,
        };
      })
    );
  }

  function handleResetProgress() {
    const confirmed = window.confirm(
      "¿Seguro que quieres borrar tu progreso? Se eliminarán tus logs y se restaurarán los quests iniciales."
    );

    if (!confirmed) return;

    setQuests(defaultQuests);
    setQuestLogs([]);
  }

  const pages = {
    home: <Home quests={quests} questLogs={questLogs} />,
    generate: (
      <GenerateQuest quests={quests} onCompleteQuest={handleCompleteQuest} />
    ),
library: (
  <QuestLibrary
    quests={quests}
    onAddQuest={handleAddQuest}
    onDeleteQuest={handleDeleteQuest}
  />
),
    journal: <Journal questLogs={questLogs} />,
    stats: <Stats quests={quests} questLogs={questLogs} />,
  };

  return (
    <div className="app-shell">
      <nav className="navbar">
        <button onClick={() => setCurrentPage("home")}>Home</button>
        <button onClick={() => setCurrentPage("generate")}>Generate</button>
        <button onClick={() => setCurrentPage("library")}>Library</button>
        <button onClick={() => setCurrentPage("journal")}>Journal</button>
        <button onClick={() => setCurrentPage("stats")}>Stats</button>
      </nav>

      <main className="page-container">{pages[currentPage]}</main>

      <footer className="app-footer">
        <button className="danger-button" onClick={handleResetProgress}>
          Resetear progreso
        </button>
      </footer>
    </div>
  );
}

export default App;