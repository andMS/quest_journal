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

function getStartOfWeek(date) {
  const currentDate = new Date(date);
  const day = currentDate.getDay();
  const diff = day === 0 ? -6 : 1 - day;

  currentDate.setDate(currentDate.getDate() + diff);
  currentDate.setHours(0, 0, 0, 0);

  return currentDate;
}

function Home({ questLogs }) {
  const weeklyGoal = 5;

  const totalCompleted = questLogs.length;

  const totalXp = questLogs.reduce((sum, log) => {
    return sum + log.xpEarned;
  }, 0);

  const mostExploredCategory = getMostCommonValue(questLogs, "category");
  const mostCommonMoodAfter = getMostCommonValue(questLogs, "moodAfter");

  const startOfWeek = getStartOfWeek(new Date());

  const weeklyCompleted = questLogs.filter((log) => {
    const completedDate = new Date(log.completedAt);
    return completedDate >= startOfWeek;
  }).length;

  const weeklyProgressPercentage = Math.min(
    (weeklyCompleted / weeklyGoal) * 100,
    100
  );

  return (
    <section>
      <div className="hero-card">
        <p className="eyebrow">Quest Journal</p>
        <h1>Pequeñas misiones para construir una vida que sí se sienta tuya.</h1>
        <p>
          Elige una side quest, vívela, regístrala y observa qué tipo de vida
          estás construyendo con tus acciones pequeñas.
        </p>
      </div>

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
          <span className="stat-label">Mood dominante después</span>
          <strong>
            {mostCommonMoodAfter
              ? `${getMoodLabel(mostCommonMoodAfter[0])} (${mostCommonMoodAfter[1]})`
              : "—"}
          </strong>
        </article>
      </div>

      <article className="weekly-card">
        <div>
          <span className="stat-label">Meta semanal</span>
          <h2>
            {weeklyCompleted}/{weeklyGoal} side quests esta semana
          </h2>
        </div>

        <div className="progress-bar">
          <div
            className="progress-bar__fill"
            style={{ width: `${weeklyProgressPercentage}%` }}
          />
        </div>

        <p>
          {weeklyCompleted >= weeklyGoal
            ? "Meta semanal completada. Main character behavior."
            : "No necesitas hacerlo perfecto. Solo seguir eligiendo pequeñas aventuras."}
        </p>
      </article>
    </section>
  );
}

export default Home;