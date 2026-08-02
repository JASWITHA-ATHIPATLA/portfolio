import "./About.css";

const HIGHLIGHTS = [
  { icon: "🎓", label: "B.Tech CSBS", value: "VIT-AP University" },
  { icon: "⭐", label: "CGPA", value: "" },
  { icon: "💻", label: "Focus", value: "MERN Stack" },
  { icon: "🏆", label: "Open Source", value: "GSSoC'25 Contributor" },
];

const About = () => {
  return (
    <section id="about" className="section about">
      <div className="section-inner about__inner">
        <div className="about__text">
          <span className="section-eyebrow">📚 About Me</span>
          <h2 className="section-title">A developer who enjoys the whole stack</h2>
          <p className="about__paragraph">
            I'm Jaswitha, a Computer Science and Business Systems student at
            VIT-AP University . I like turning ideas into
            working products — from designing a MongoDB schema to polishing
            the last pixel of a React component.
          </p>
          <p className="about__paragraph">
            My core interests lie in full-stack web development, data
            structures & algorithms, and building things that solve real,
            everyday problems — like tracking expenses or splitting group
            bills without the awkward math. Outside of code, I compete in
            marathons and badminton, and I'm slowly working my way up the
            LeetCode leaderboard. ⚡
          </p>

          <div className="about__highlights">
            {HIGHLIGHTS.map((item) => (
              <div className="about__highlight" key={item.label}>
                <span className="about__highlight-icon">{item.icon}</span>
                <div>
                  <p className="about__highlight-label">{item.label}</p>
                  <p className="about__highlight-value">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="about__panel">
          <div className="about__panel-header">
            <span className="about__panel-dot"></span>
            about.js
          </div>
          <pre className="about__panel-body">
{`{
  name: "Jaswitha Athipatla",
  role: "Full-Stack Developer",
  based_in: "India",
  currently: "Learning & Building 🚀",
  strengths: [
    "DSA", "OOP", "DBMS", "OS"
  ],
}`}
          </pre>
        </div>
      </div>
    </section>
  );
};

export default About;
