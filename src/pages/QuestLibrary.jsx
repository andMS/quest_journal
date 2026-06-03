import { useMemo, useState } from "react";
import AddQuestForm from "../components/AddQuestForm";
import {
  questCategories,
  energyLevels,
  questSizes,
} from "../data/defaultQuests";

const QUESTS_PER_PAGE = 15;

function QuestLibrary({ quests, onAddQuest, onDeleteQuest }) {
  const [isAddQuestOpen, setIsAddQuestOpen] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedEnergy, setSelectedEnergy] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  function handleSaveQuest(newQuest) {
    onAddQuest(newQuest);
    setIsAddQuestOpen(false);
    setCurrentPage(1);
  }

  function clearFilters() {
    setSelectedCategory("");
    setSelectedSize("");
    setSelectedEnergy("");
    setSelectedStatus("all");
    setCurrentPage(1);
  }

  function handleFilterChange(callback) {
    callback();
    setCurrentPage(1);
  }

  const filteredQuests = useMemo(() => {
    return quests.filter((quest) => {
      const matchesCategory =
        selectedCategory === "" || quest.category === selectedCategory;

      const matchesSize = selectedSize === "" || quest.size === selectedSize;

      const matchesEnergy =
        selectedEnergy === "" || quest.energy === selectedEnergy;

      const matchesStatus =
        selectedStatus === "all" ||
        (selectedStatus === "active" && quest.isActive) ||
        (selectedStatus === "inactive" && !quest.isActive) ||
        (selectedStatus === "custom" && quest.isCustom) ||
        (selectedStatus === "default" && !quest.isCustom);

      return matchesCategory && matchesSize && matchesEnergy && matchesStatus;
    });
  }, [quests, selectedCategory, selectedSize, selectedEnergy, selectedStatus]);

  const totalPages = Math.ceil(filteredQuests.length / QUESTS_PER_PAGE) || 1;

  const paginatedQuests = useMemo(() => {
    const startIndex = (currentPage - 1) * QUESTS_PER_PAGE;
    const endIndex = startIndex + QUESTS_PER_PAGE;

    return filteredQuests.slice(startIndex, endIndex);
  }, [filteredQuests, currentPage]);

  function goToPreviousPage() {
    setCurrentPage((page) => Math.max(page - 1, 1));
  }

  function goToNextPage() {
    setCurrentPage((page) => Math.min(page + 1, totalPages));
  }

  return (
    <section>
      <div className="page-header">
        <div>
          <h1>Quest Library</h1>
          <p>Aquí vivirán todos tus side quests.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => setIsAddQuestOpen(true)}
        >
          + Agregar side quest
        </button>
      </div>

      <div className="filters-panel">
        <div className="form-group">
          <label>Categoría</label>
          <select
            value={selectedCategory}
            onChange={(event) =>
              handleFilterChange(() => setSelectedCategory(event.target.value))
            }
          >
            <option value="">Todas</option>
            {questCategories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Tamaño</label>
          <select
            value={selectedSize}
            onChange={(event) =>
              handleFilterChange(() => setSelectedSize(event.target.value))
            }
          >
            <option value="">Todos</option>
            {questSizes.map((size) => (
              <option key={size.value} value={size.value}>
                {size.label}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Energía</label>
          <select
            value={selectedEnergy}
            onChange={(event) =>
              handleFilterChange(() => setSelectedEnergy(event.target.value))
            }
          >
            <option value="">Todas</option>
            {energyLevels.map((energy) => (
              <option key={energy.value} value={energy.value}>
                {energy.label}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Estado</label>
          <select
            value={selectedStatus}
            onChange={(event) =>
              handleFilterChange(() => setSelectedStatus(event.target.value))
            }
          >
            <option value="all">Todos</option>
            <option value="active">Activos</option>
            <option value="inactive">Retirados</option>
            <option value="custom">Custom</option>
            <option value="default">Precargados</option>
          </select>
        </div>

        <button onClick={clearFilters}>Limpiar filtros</button>
      </div>

      <div className="library-summary">
        <p className="results-count">
          Mostrando {paginatedQuests.length} de {filteredQuests.length} side
          quests filtrados. Total en biblioteca: {quests.length}.
        </p>

        <p className="results-count">
          Página {currentPage} de {totalPages}
        </p>
      </div>

      {filteredQuests.length === 0 && (
        <p className="empty-state">
          No hay side quests con esos filtros. Prueba cambiar la categoría,
          tamaño, energía o estado.
        </p>
      )}

      <div className="quest-list">
        {paginatedQuests.map((quest) => (
          <article className="quest-card" key={quest.id}>
            <div className="quest-card__header">
              <span>{quest.category}</span>
              <span>{quest.xp} XP</span>
              {quest.isCustom && <span>Custom</span>}
            </div>

            <h2>{quest.title}</h2>
            <p>{quest.description}</p>

            <div className="quest-card__meta">
              <span>{quest.size === "small" ? "Pequeño" : "Grande"}</span>
              <span>Energía: {quest.energy}</span>
              <span>{quest.durationMinutes} min</span>
              <span>{quest.isActive ? "Activa" : "Retirada"}</span>
              <span>Hecha {quest.timesCompleted} veces</span>
            </div>

            <div className="quest-actions">
              <button
                className="danger-button"
                onClick={() => onDeleteQuest(quest.id)}
              >
                Eliminar quest
              </button>
            </div>
          </article>
        ))}
      </div>

      {filteredQuests.length > QUESTS_PER_PAGE && (
        <div className="pagination">
          <button onClick={goToPreviousPage} disabled={currentPage === 1}>
            ← Anterior
          </button>

          <span>
            Página {currentPage} de {totalPages}
          </span>

          <button onClick={goToNextPage} disabled={currentPage === totalPages}>
            Siguiente →
          </button>
        </div>
      )}

      {isAddQuestOpen && (
        <AddQuestForm
          onClose={() => setIsAddQuestOpen(false)}
          onSave={handleSaveQuest}
        />
      )}
    </section>
  );
}

export default QuestLibrary;