import "./Projects.css";

const PROJECTS = [
  {
    title: "Expense Tracker",
    icon: "💰",
    description:
      "A full-stack expense management app to log, categorize, and visualize daily spending, with authentication and a clean dashboard for tracking budgets over time.",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    github: "https://github.com/",
    demo: "https://vercel.com/",
  },
  {
    title: "Debt Simplified",
    icon: "🤝",
    description:
      "A group expense splitter that simplifies who-owes-whom among friends by minimizing the total number of transactions needed to settle shared expenses.",
    stack: ["React", "Node.js", "Express", "MongoDB", "REST APIs"],
    github: "https://github.com/",
    demo: "https://vercel.com/",
  },
  {
    title: "Blogify",
    icon: "✍️",
    description: "A blogging project for creating and sharing posts.",
    stack: ["React", "Vite", "Express", "MongoDB", "JWT"],
    github: "https://github.com/JASWITHA-ATHIPATLA/Blogify",
    demo: "https://blogifyvitapacin.vercel.app/",
  },
  {
    title: "NutriCheck",
    icon: "🥗",
    description: "A nutrition-focused project with a live web app.",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "FastAPI",
      "Scikit-learn",
      "Chrome Extension",
    ],
    github: "https://github.com/JASWITHA-ATHIPATLA/NutriCheck",
    demo: "https://nutricheck-rho.vercel.app/",
  },
  {
    title: "NPL Project",
    icon: "🧠",
    description: "Explore the live project and its source code.",
    stack: ["Python", "Streamlit", "React", "BeautifulSoup", "Scikit-learn"],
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

              {project.stack && (
                <div className="project-card__stack">
                  {project.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              )}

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
