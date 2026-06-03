import { moods } from "../data/moods";

function getMostCommonValue(items, key) {
  if (items.length === 0) return null;

  const counts = items.reduce((acc, item) => {
    const value = item[key];
    if (!value) return acc;

    acc[value] = (acc[value] || 0) + 1;
    return acc;
  }, {});

  return Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
}

function getMoodLabel(value) {
  const mood = moods.find((mood) => mood.value === value);
  return mood ? `${mood.emoji} ${mood.label}` : value;
}

function Stats({ questLogs }) {
  const totalCompleted = questLogs.length;

  const totalXp = questLogs.reduce((sum, log) => {
    return sum + log.xpEarned;
  }, 0);

  const mostExploredCategory = getMostCommonValue(questLogs, "category");
  const mostCommonMoodBefore = getMostCommonValue(questLogs, "moodBefore");
  const mostCommonMoodAfter = getMostCommonValue(questLogs, "moodAfter");

  const smallQuests = questLogs.filter((log) => log.size === "small").length;
  const largeQuests = questLogs.filter((log) => log.size === "large").length;

  return (
    <section>
      <h1>Stats</h1>
      <p>Resumen de XP, moods y categorías exploradas.</p>

      {questLogs.length === 0 && (
        <p className="empty-state">
          Todavía no hay stats. Completa una side quest para empezar a ver tu
          resumen.
        </p>
      )}

      <div className="stats-grid">
        <article className="stat-card">
          <span className="stat-label">XP total</span>
          <strong>{totalXp}</strong>
        </article>

        <article className="stat-card">
          <span className="stat-label">Quests completados</span>
          <strong>{totalCompleted}</strong>
        </article>

        <article className="stat-card">
          <span className="stat-label">Categoría más explorada</span>
          <strong>
            {mostExploredCategory
              ? `${mostExploredCategory[0]} (${mostExploredCategory[1]})`
              : "—"}
          </strong>
        </article>

        <article className="stat-card">
          <span className="stat-label">Mood más común antes</span>
          <strong>
            {mostCommonMoodBefore
              ? `${getMoodLabel(mostCommonMoodBefore[0])} (${mostCommonMoodBefore[1]})`
              : "—"}
          </strong>
        </article>

        <article className="stat-card">
          <span className="stat-label">Mood más común después</span>
          <strong>
            {mostCommonMoodAfter
              ? `${getMoodLabel(mostCommonMoodAfter[0])} (${mostCommonMoodAfter[1]})`
              : "—"}
          </strong>
        </article>

        <article className="stat-card">
          <span className="stat-label">Pequeños vs grandes</span>
          <strong>
            {smallQuests} pequeños / {largeQuests} grandes
          </strong>
        </article>
      </div>
    </section>
  );
}

export default Stats;