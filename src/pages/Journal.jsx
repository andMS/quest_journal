import { moods } from "../data/moods";

function getMoodLabel(value) {
  const mood = moods.find((mood) => mood.value === value);
  return mood ? `${mood.emoji} ${mood.label}` : value;
}

function formatDate(dateString) {
  return new Intl.DateTimeFormat("es-MX", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(dateString));
}

function Journal({ questLogs }) {
  return (
    <section>
      <h1>Journal</h1>
      <p>Historial de side quests completados.</p>

      {questLogs.length === 0 && (
        <p className="empty-state">
          Todavía no has completado side quests. Cuando completes una, aparecerá
          aquí.
        </p>
      )}

      <div className="quest-list">
        {questLogs.map((log) => (
          <article className="quest-card" key={log.id}>
            <div className="quest-card__header">
              <span>{log.category}</span>
              <span>+{log.xpEarned} XP</span>
            </div>

            <h2>{log.questTitle}</h2>
            <p>{log.note || "Sin nota."}</p>

            <div className="quest-card__meta">
              <span>{formatDate(log.completedAt)}</span>
              <span>Antes: {getMoodLabel(log.moodBefore)}</span>
              <span>Después: {getMoodLabel(log.moodAfter)}</span>
              <span>{log.repeatAgain ? "Repetible" : "Retirada"}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Journal;