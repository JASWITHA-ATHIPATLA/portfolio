import "./Skills.css";

const SKILL_GROUPS = [
  {
    title: "Languages",
    icon: "💻",
    skills: ["C", "C++", "JavaScript", "SQL"],
  },
  {
    title: "Frontend",
    icon: "🎨",
    skills: ["HTML5", "CSS3", "React.js"],
  },
  {
    title: "Backend",
    icon: "⚙️",
    skills: ["Node.js", "Express.js", "REST APIs", "JWT"],
  },
  {
    title: "Databases",
    icon: "🗄️",
    skills: ["MongoDB", "MySQL"],
  },
  {
    title: "Core CS",
    icon: "📚",
    skills: ["DSA", "OOP", "DBMS", "Operating Systems"],
  },
  {
    title: "Tools & Platforms",
    icon: "🛠️",
    skills: ["Git", "GitHub", "VS Code", "Vercel"],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="section skills">
      <div className="section-inner">
        <span className="section-eyebrow">⚡ Skills</span>
        <h2 className="section-title">Technologies I work with</h2>
        <p className="section-subtitle">
          A blend of core computer science fundamentals and modern web
          development tools I use to build end-to-end applications.
        </p>

        <div className="skills__grid">
          {SKILL_GROUPS.map((group) => (
            <div className="skill-card" key={group.title}>
              <div className="skill-card__header">
                <span className="skill-card__icon">{group.icon}</span>
                <h3 className="skill-card__title">{group.title}</h3>
              </div>
              <div className="skill-card__tags">
                {group.skills.map((skill) => (
                  <span className="skill-card__tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
