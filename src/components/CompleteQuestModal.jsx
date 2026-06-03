import { useState } from "react";
import { moods } from "../data/moods";

function CompleteQuestModal({ quest, onClose, onSave }) {
  const [moodBefore, setMoodBefore] = useState("");
  const [moodAfter, setMoodAfter] = useState("");
  const [note, setNote] = useState("");
  const [repeatAgain, setRepeatAgain] = useState(true);

  function handleSubmit(event) {
    event.preventDefault();

    const logEntry = {
      id: crypto.randomUUID(),
      questId: quest.id,
      questTitle: quest.title,
      category: quest.category,
      size: quest.size,
      completedAt: new Date().toISOString(),
      moodBefore,
      moodAfter,
      note,
      xpEarned: quest.xp,
      repeatAgain,
    };

    onSave(logEntry);
  }

  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        <button className="modal-close-button" onClick={onClose}>
          ✕
        </button>

        <h2>Completar side quest</h2>
        <p className="modal-subtitle">{quest.title}</p>

        <form className="complete-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>¿Cómo te sentías antes?</label>
            <select
              value={moodBefore}
              onChange={(event) => setMoodBefore(event.target.value)}
              required
            >
              <option value="">Selecciona un mood</option>
              {moods.map((mood) => (
                <option key={mood.value} value={mood.value}>
                  {mood.emoji} {mood.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>¿Cómo te sientes ahora?</label>
            <select
              value={moodAfter}
              onChange={(event) => setMoodAfter(event.target.value)}
              required
            >
              <option value="">Selecciona un mood</option>
              {moods.map((mood) => (
                <option key={mood.value} value={mood.value}>
                  {mood.emoji} {mood.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Nota de la experiencia</label>
            <textarea
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="¿Qué pasó? ¿Qué sentiste? ¿Qué quieres recordar?"
              rows="4"
            />
          </div>

          <div className="checkbox-row">
            <input
              id="repeatAgain"
              type="checkbox"
              checked={repeatAgain}
              onChange={(event) => setRepeatAgain(event.target.checked)}
            />
            <label htmlFor="repeatAgain">
              Quiero que este quest vuelva a aparecer
            </label>
          </div>

          <button className="primary-button" type="submit">
            Guardar en journal
          </button>
        </form>
      </div>
    </div>
  );
}

export default CompleteQuestModal;