import "./Projects.css";

const PROJECTS = [
  {
    title: "Blogify",
    icon: "✍️",
    description: "A blogging project for creating and sharing posts.",
    github: "https://github.com/JASWITHA-ATHIPATLA/Blogify",
    demo: "https://blogifyvitapacin.vercel.app/",
  },
  {
    title: "NutriCheck",
    icon: "🥗",
    description: "A nutrition-focused project with a live web app.",
    github: "https://github.com/JASWITHA-ATHIPATLA/NutriCheck",
    demo: "https://nutricheck-rho.vercel.app/",
  },
  {
    title: "NPL Project",
    icon: "🧠",
    description: "Explore the live project and its source code.",
    github: "https://github.com/JASWITHA-ATHIPATLA/NPL-project",
    demo: "https://npl-project-scqx-lac.vercel.app/",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="section projects">
      <div className="section-inner">
        <span className="section-eyebrow">🚀 Projects</span>
        <h2 className="section-title">Things I've built</h2>
        <p className="section-subtitle">
          A selection of my projects, with links to their live demos and source
          code.
        </p>

        <div className="projects__grid">
          {PROJECTS.map((project) => (
            <article className="project-card" key={project.title}>
              <div className="project-card__top">
                <span className="project-card__icon">{project.icon}</span>
                <h3 className="project-card__title">{project.title}</h3>
              </div>

              <p className="project-card__desc">{project.description}</p>

              <div className="project-card__actions">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--ghost btn--sm"
                >
                  GitHub
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--primary btn--sm"
                >
                  Live Demo
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
