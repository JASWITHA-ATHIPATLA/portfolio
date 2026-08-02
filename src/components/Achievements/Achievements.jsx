import "./Achievements.css";

const ACHIEVEMENTS = [
  {
    icon: "🥇",
    title: "5 km Marathon",
    detail: "Gold Medalist",
  },
  {
    icon: "🏸",
    title: "University Badminton",
    detail: "Winner",
  },
  {
    icon: "🎯",
    title: "Smart India Hackathon",
    detail: "Participant",
  },
  {
    icon: "⭐",
    title: "DSA Quest",
    detail: "84th Rank",
  },
  {
    icon: "🧩",
    title: "LeetCode",
    detail: "Active Problem Solver",
  },
];

const Achievements = () => {
  return (
    <section id="achievements" className="section achievements">
      <div className="section-inner">
        <span className="section-eyebrow">🏆 Achievements</span>
        <h2 className="section-title">Milestones along the way</h2>
        <p className="section-subtitle">
          A mix of technical and athletic wins — I like challenges both on
          the field and on the leaderboard.
        </p>

        <div className="achievements__grid">
          {ACHIEVEMENTS.map((item) => (
            <div className="achievement-card" key={item.title}>
              <span className="achievement-card__icon">{item.icon}</span>
              <h3 className="achievement-card__title">{item.title}</h3>
              <p className="achievement-card__detail">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
