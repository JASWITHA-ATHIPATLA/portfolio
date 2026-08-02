import "./Experience.css";

const EXPERIENCE = [
  {
    role: "SAP Intern",
    org: "Amara Raja Energy & Mobility Ltd",
    period: "Internship",
    icon: "🏭",
    points: [
      "Worked with SAP modules to support core business processes and data workflows.",
      "Gained hands-on exposure to enterprise systems used in real manufacturing operations.",
    ],
  },
  {
    role: "Open Source Contributor",
    org: "GirlScript Summer of Code (GSSoC'25)",
    period: "Program",
    icon: "🌱",
    points: [
      "Contributed to open-source repositories as part of GSSoC'25.",
      "Collaborated with a distributed developer community, raising and reviewing pull requests.",
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="section experience">
      <div className="section-inner">
        <span className="section-eyebrow">💼 Experience</span>
        <h2 className="section-title">Where I've worked</h2>
        <p className="section-subtitle">
          Practical, hands-on experience across enterprise systems and the
          open-source community.
        </p>

        <div className="timeline">
          {EXPERIENCE.map((item, index) => (
            <div className="timeline__item" key={item.role}>
              <div className="timeline__marker">
                <span>{item.icon}</span>
              </div>
              <div className="timeline__card">
                <span className="timeline__period">{item.period}</span>
                <h3 className="timeline__role">{item.role}</h3>
                <p className="timeline__org">{item.org}</p>
                <ul className="timeline__points">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
