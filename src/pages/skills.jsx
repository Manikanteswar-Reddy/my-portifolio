import "../styles/skills.css";

const skillGroups = [
  {
    title: "Backend engineering",
    description: "Python and frameworks for building maintainable web applications and services.",
    skills: ["Python", "Django", "Flask", "FastAPI", "Django REST Framework"],
  },
  {
    title: "APIs & ORMs",
    description: "API design, documentation, and ORM-based database integration.",
    skills: ["RESTful APIs", "SQLAlchemy", "Django ORM", "Swagger", "OpenAPI"],
  },
  {
    title: "Databases",
    description: "Relational, document, analytical, and time-series data platforms.",
    skills: ["SQL", "MySQL", "SQL Server", "PostgreSQL", "MongoDB", "Snowflake", "InfluxDB"],
  },
  {
    title: "Database tools",
    description: "Tools for database development and administration.",
    skills: ["MySQL Workbench", "SQL Server Management Studio (SSMS)"],
  },
  {
    title: "Frontend & templates",
    description: "Web technologies for responsive interfaces and server-rendered pages.",
    skills: ["HTML5", "CSS3", "JavaScript", "React.js", "jQuery", "Jinja2"],
  },
  {
    title: "Data & visualization",
    description: "Python libraries for data processing, analysis, and visualization.",
    skills: ["NumPy", "Pandas", "Matplotlib"],
  },
  {
    title: "Testing & automation",
    description: "Testing frameworks for application quality and workflow automation.",
    skills: ["unittest", "pytest", "Robot Framework"],
  },
  {
    title: "Development & delivery",
    description: "Tools and practices for collaboration, source control, and delivery.",
    skills: ["Postman", "Git", "Jira", "Phabricator", "Azure DevOps", "CI/CD"],
  },
  {
    title: "Cloud & orchestration",
    description: "Cloud platforms, containerization, event streaming, and workflow orchestration.",
    skills: ["Docker", "Kubernetes", "Azure", "AWS", "Kafka", "Apache Airflow"],
  },
  {
    title: "AI & AI-assisted development",
    description: "LLMs, RAG, and agents, plus AI-assisted code generation, debugging, refactoring, reviews, documentation, and test creation.",
    skills: ["LLMs", "RAG", "AI agents", "AI coding assistants"],
  },
];

function Skills() {
  return (
    <div className="page-shell skills-page">
      <header className="skills-header">
        <p className="skills-kicker">Skills</p>
        <h1>
          My technical <em>toolkit.</em>
        </h1>
        <p>
          A practical toolkit spanning Python backend engineering, data,
          testing, cloud delivery, and AI-assisted development.
        </p>
      </header>

      <section className="skills-grid" aria-label="Skills by category">
        {skillGroups.map((group, index) => (
          <article className="skill-card" key={group.title}>
            <div className="skill-card-heading">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h2>{group.title}</h2>
            </div>
            <p>{group.description}</p>
            <ul>
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>
    </div>
  );
}

export default Skills;
