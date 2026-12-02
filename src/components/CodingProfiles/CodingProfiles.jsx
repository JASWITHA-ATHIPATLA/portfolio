import "./CodingProfiles.css";

const PROFILES = [
  {
    icon: "💻",
    name: "GitHub",
    handle: "@jaswitha-athipatla",
    description: "Code, contributions & open-source activity",
    link: "https://github.com/JASWITHA-ATHIPATLA",
  },
  {
    icon: "🧩",
    name: "LeetCode",
    handle: "@ATHIPATLAJASWI",
    description: "DSA practice & problem-solving streak",
    link: "https://leetcode.com/u/ATHIPATLAJASWI",
  },
  {
    icon: "🔗",
    name: "LinkedIn",
    handle: "Jaswitha Athipatla",
    description: "Professional network & career updates",
    link: "https://linkedin.com/in/jaswitha-athipatla",
  },
];

const CodingProfiles = () => {
  return (
    <section id="profiles" className="section profiles">
      <div className="section-inner">
        <span className="section-eyebrow">🔗 Profiles</span>
        <h2 className="section-title">Find me online</h2>
        <p className="section-subtitle">
          Where I share code, solve problems, and connect professionally.
        </p>

        <div className="profiles__grid">
          {PROFILES.map((profile) => (
            <a
              className="profile-card"
              href={profile.link}
              target="_blank"
              rel="noreferrer"
              key={profile.name}
            >
              <span className="profile-card__icon">{profile.icon}</span>
              <div className="profile-card__body">
                <h3 className="profile-card__name">{profile.name}</h3>
                <p className="profile-card__handle">{profile.handle}</p>
                <p className="profile-card__desc">{profile.description}</p>
              </div>
              <span className="profile-card__arrow">→</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CodingProfiles;
