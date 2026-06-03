function QuestLibrary({ quests }) {
  return (
    <section>
      <h1>Quest Library</h1>
      <p>Aquí vivirán todos tus side quests.</p>

      <div className="quest-list">
        {quests.map((quest) => (
          <article className="quest-card" key={quest.id}>
            <div className="quest-card__header">
              <span>{quest.category}</span>
              <span>{quest.xp} XP</span>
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
          </article>
        ))}
      </div>
    </section>
  );
}

export default QuestLibrary;