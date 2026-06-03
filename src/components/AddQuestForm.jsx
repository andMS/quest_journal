import { useState } from "react";
import {
  questCategories,
  energyLevels,
  questSizes,
  difficultyLevels,
  locationTypes,
  questModes,
} from "../data/defaultQuests";

function getDefaultXp(size, difficulty) {
  if (size === "small" && difficulty === "easy") return 10;
  if (size === "small" && difficulty === "medium") return 20;
  if (size === "small" && difficulty === "hard") return 35;
  if (size === "large" && difficulty === "easy") return 40;
  if (size === "large" && difficulty === "medium") return 60;
  if (size === "large" && difficulty === "hard") return 90;

  return 10;
}

function AddQuestForm({ onClose, onSave }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState(questCategories[0]);
  const [size, setSize] = useState("small");
  const [energy, setEnergy] = useState("low");
  const [difficulty, setDifficulty] = useState("easy");
  const [durationMinutes, setDurationMinutes] = useState(30);
  const [location, setLocation] = useState("anywhere");
  const [mode, setMode] = useState("solo");
  const [isRepeatable, setIsRepeatable] = useState(true);
  const [tagsInput, setTagsInput] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const tags = tagsInput
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);

    const newQuest = {
      id: crypto.randomUUID(),
      title,
      description,
      category,
      size,
      energy,
      difficulty,
      durationMinutes: Number(durationMinutes),
      location,
      mode,
      xp: getDefaultXp(size, difficulty),
      tags,
      isRepeatable,
      isActive: true,
      isCustom: true,
      timesCompleted: 0,
    };

    onSave(newQuest);
  }

  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        <button className="modal-close-button" onClick={onClose}>
          ✕
        </button>

        <h2>Agregar side quest</h2>
        <p className="modal-subtitle">
          Crea una misión personalizada para tu biblioteca.
        </p>

        <form className="complete-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Título</label>
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Ej. Ir a una cafetería nueva"
              required
            />
          </div>

          <div className="form-group">
            <label>Descripción</label>
            <textarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Describe qué hay que hacer y con qué intención."
              rows="4"
              required
            />
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label>Categoría</label>
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                {questCategories.map((categoryOption) => (
                  <option key={categoryOption} value={categoryOption}>
                    {categoryOption}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Tamaño</label>
              <select
                value={size}
                onChange={(event) => setSize(event.target.value)}
              >
                {questSizes.map((sizeOption) => (
                  <option key={sizeOption.value} value={sizeOption.value}>
                    {sizeOption.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Energía</label>
              <select
                value={energy}
                onChange={(event) => setEnergy(event.target.value)}
              >
                {energyLevels.map((energyOption) => (
                  <option key={energyOption.value} value={energyOption.value}>
                    {energyOption.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Dificultad</label>
              <select
                value={difficulty}
                onChange={(event) => setDifficulty(event.target.value)}
              >
                {difficultyLevels.map((difficultyOption) => (
                  <option
                    key={difficultyOption.value}
                    value={difficultyOption.value}
                  >
                    {difficultyOption.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Duración en minutos</label>
              <input
                type="number"
                min="1"
                value={durationMinutes}
                onChange={(event) => setDurationMinutes(event.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Ubicación</label>
              <select
                value={location}
                onChange={(event) => setLocation(event.target.value)}
              >
                {locationTypes.map((locationOption) => (
                  <option
                    key={locationOption.value}
                    value={locationOption.value}
                  >
                    {locationOption.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Modo</label>
              <select
                value={mode}
                onChange={(event) => setMode(event.target.value)}
              >
                {questModes.map((modeOption) => (
                  <option key={modeOption.value} value={modeOption.value}>
                    {modeOption.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Tags opcionales</label>
            <input
              value={tagsInput}
              onChange={(event) => setTagsInput(event.target.value)}
              placeholder="Ej. café, journaling, low-energy"
            />
          </div>

          <div className="checkbox-row">
            <input
              id="customQuestRepeatable"
              type="checkbox"
              checked={isRepeatable}
              onChange={(event) => setIsRepeatable(event.target.checked)}
            />
            <label htmlFor="customQuestRepeatable">
              Quiero que este quest pueda repetirse
            </label>
          </div>

          <button className="primary-button" type="submit">
            Guardar side quest
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddQuestForm;