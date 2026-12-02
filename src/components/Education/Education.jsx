import "./Education.css";

const EDUCATION = [
  {
    icon: "🎓",
    degree: "B.Tech in Computer Science and Business Systems (CSBS)",
    school: "VIT-AP University",
  },
  {
    icon: "📘",
    degree: "XII – State Board (MPC)",
    school: "Narayana Junior College",
    detail: "2023 · 96.9%",
  },
  {
    icon: "📚",
    degree: "X – State Board",
    school: "Ratnam High School",
    detail: "2021",
  },
];

const Education = () => {
  return (
    <section id="education" className="section education">
      <div className="section-inner">
        <span className="section-eyebrow">🎓 Education</span>
        <h2 className="section-title">Academic background</h2>
        <p className="section-subtitle">
          Building a strong foundation in computer science, blended with
          business systems thinking.
        </p>

        <div className="education__grid">
          {EDUCATION.map((edu) => (
            <div className="education-card" key={edu.degree}>
              <span className="education-card__icon">{edu.icon}</span>
              <div>
                <h3 className="education-card__degree">{edu.degree}</h3>
                <p className="education-card__school">{edu.school}</p>
                {edu.detail && (
                  <span className="education-card__badge">{edu.detail}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
