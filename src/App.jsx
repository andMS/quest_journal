import { useState } from "react";
import Home from "./pages/Home";
import GenerateQuest from "./pages/GenerateQuest";
import QuestLibrary from "./pages/QuestLibrary";
import Journal from "./pages/Journal";
import Stats from "./pages/Stats";

const pages = {
  home: <Home />,
  generate: <GenerateQuest />,
  library: <QuestLibrary />,
  journal: <Journal />,
  stats: <Stats />,
};

function App() {
  const [currentPage, setCurrentPage] = useState("home");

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