import { useState } from "react";
import CompleteQuestModal from "../components/CompleteQuestModal";
import {
  defaultQuests,
  questCategories,
  energyLevels,
  questSizes,
} from "../data/defaultQuests";

function GenerateQuest() {
  const [quests, setQuests] = useState(defaultQuests);
  const [questLogs, setQuestLogs] = useState([]);

  const [selectedSize, setSelectedSize] = useState("small");
  const [selectionMode, setSelectionMode] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedEnergy, setSelectedEnergy] = useState("");
  const [currentQuest, setCurrentQuest] = useState(null);
  const [hasGenerated, setHasGenerated] = useState(false);
  const [isCompleteModalOpen, setIsCompleteModalOpen] = useState(false);

  function generateQuest() {
    setHasGenerated(true);

    const availableQuests = quests.filter((quest) => {
      const matchesSize = quest.size === selectedSize;
      const matchesCategory =
        selectionMode === "all" || quest.category === selectedCategory;
      const matchesEnergy =
        selectedEnergy === "" || quest.energy === selectedEnergy;
      const isActive = quest.isActive;

      return matchesSize && matchesCategory && matchesEnergy && isActive;
    });

    if (availableQuests.length === 0) {
      setCurrentQuest(null);
      return;
    }

    const randomIndex = Math.floor(Math.random() * availableQuests.length);
    setCurrentQuest(availableQuests[randomIndex]);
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

    setIsCompleteModalOpen(false);
    setCurrentQuest(null);
    setHasGenerated(false);

    console.log("Quest logs:", [...questLogs, logEntry]);
  }

  return (
    <section>
      <h1>Generate Quest</h1>
      <p>Elige el tipo de side quest que quieres hacer hoy.</p>

      <div className="generator-panel">
        <div className="form-group">
          <label>Tamaño</label>
          <div className="button-group">
            {questSizes.map((size) => (
              <button
                key={size.value}
                className={selectedSize === size.value ? "active" : ""}
                onClick={() => setSelectedSize(size.value)}
              >
                {size.label}
              </button>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label>Modo de selección</label>
          <div className="button-group">
            <button
              className={selectionMode === "all" ? "active" : ""}
              onClick={() => {
                setSelectionMode("all");
                setSelectedCategory("");
              }}
            >
              Al azar de todos
            </button>

            <button
              className={selectionMode === "category" ? "active" : ""}
              onClick={() => setSelectionMode("category")}
            >
              Por categoría
            </button>
          </div>
        </div>

        {selectionMode === "category" && (
          <div className="form-group">
            <label>Categoría</label>
            <select
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
            >
              <option value="">Selecciona una categoría</option>
              {questCategories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="form-group">
          <label>Energía</label>
          <select
            value={selectedEnergy}
            onChange={(event) => setSelectedEnergy(event.target.value)}
          >
            <option value="">Cualquier energía</option>
            {energyLevels.map((energy) => (
              <option key={energy.value} value={energy.value}>
                {energy.label}
              </option>
            ))}
          </select>
        </div>

        <button className="primary-button" onClick={generateQuest}>
          Generar side quest
        </button>
      </div>

      {currentQuest && (
        <article className="quest-card featured-quest">
          <div className="quest-card__header">
            <span>{currentQuest.category}</span>
            <span>{currentQuest.xp} XP</span>
          </div>

          <h2>{currentQuest.title}</h2>
          <p>{currentQuest.description}</p>

          <div className="quest-card__meta">
            <span>{currentQuest.size === "small" ? "Pequeño" : "Grande"}</span>
            <span>Energía: {currentQuest.energy}</span>
            <span>{currentQuest.durationMinutes} min</span>
          </div>

          <div className="quest-actions">
            <button
              className="primary-button"
              onClick={() => setIsCompleteModalOpen(true)}
            >
              Completar quest
            </button>

            <button onClick={generateQuest}>Generar otro</button>
          </div>
        </article>
      )}

      {!hasGenerated && (
        <p className="empty-state">
          Todavía no has generado ninguna side quest.
        </p>
      )}

      {hasGenerated && !currentQuest && (
        <p className="empty-state">
          No encontré side quests con esos filtros. Prueba cambiar el tamaño,
          la energía o la categoría.
        </p>
      )}

      {isCompleteModalOpen && currentQuest && (
        <CompleteQuestModal
          quest={currentQuest}
          onClose={() => setIsCompleteModalOpen(false)}
          onSave={handleCompleteQuest}
        />
      )}
    </section>
  );
}

export default GenerateQuest;