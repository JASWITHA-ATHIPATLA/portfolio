import "./Hero.css";

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero__glow" aria-hidden="true"></div>
      <div className="hero__blob hero__blob--yellow" aria-hidden="true"></div>
      <div className="hero__blob hero__blob--mint" aria-hidden="true"></div>
      <div className="hero__blob hero__blob--coral" aria-hidden="true"></div>

      <div className="hero__inner">
        <div className="hero__text">
          <p className="hero__greeting">
            Hi, I'm <span className="hero__wave">👋</span>
          </p>
          <h1 className="hero__name">Jaswitha Athipatla</h1>
          <h2 className="hero__role">Btech Computer Science Undergraduate</h2>
          <p className="hero__summary">
            I build clean, reliable web applications from database to browser —
            currently exploring the MERN stack, solving DSA problems, and
            shipping projects that actually work. ☕ + 💻 = happy code.
          </p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary">
              View Projects 🚀
            </a>
            <a href="#contact" className="btn btn--ghost">
              Get in Touch ✨
            </a>
          </div>

          <div className="hero__socials">
            <a
              href="https://github.com/JASWITHA-ATHIPATLA"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/jaswitha-athipatla/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              LinkedIn
            </a>
            <a
              href="https://leetcode.com/u/YVzB8QpJi2/"
              target="_blank"
              rel="noreferrer"
              aria-label="LeetCode"
            >
              LeetCode
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__frame">
            <div className="hero__avatar-placeholder">
              <img src="/Formal.jpeg" alt="Jaswitha Athipatla" />
            </div>
            <span className="hero__badge hero__badge--top">
              💡 CSBS, VIT-AP
            </span>
          </div>

          <div className="hero__code-card">
            <div className="hero__code-dots">
              <i></i>
              <i></i>
              <i></i>
            </div>
            <pre className="hero__code-block">
              {`const developer = {
  name: "Jaswitha Athipatla",
  role: ["Full-Stack Dev"],
  stack: ["React", "Node", "MongoDB"],
  loves: "clean code ✨",
};`}
            </pre>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="hero__scroll"
        aria-label="Scroll to About section"
      >
        <span></span>
      </a>
    </section>
  );
};

export default Hero;
