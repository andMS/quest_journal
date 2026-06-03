import { useState } from "react";
import { defaultQuests } from "./data/defaultQuests";

import Home from "./pages/Home";
import GenerateQuest from "./pages/GenerateQuest";
import QuestLibrary from "./pages/QuestLibrary";
import Journal from "./pages/Journal";
import Stats from "./pages/Stats";

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [quests, setQuests] = useState(defaultQuests);
  const [questLogs, setQuestLogs] = useState([]);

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

  const pages = {
    home: <Home quests={quests} questLogs={questLogs} />,
    generate: (
      <GenerateQuest
        quests={quests}
        onCompleteQuest={handleCompleteQuest}
      />
    ),
    library: <QuestLibrary quests={quests} />,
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
    </div>
  );
}

export default App;