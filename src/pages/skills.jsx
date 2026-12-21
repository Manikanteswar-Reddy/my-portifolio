import "../styles/skills.css";

const skillGroups = [
  {
    title: "Backend development",
    description: "Python frameworks for building maintainable web applications and services.",
    skills: ["Python", "Django", "Flask", "FastAPI", "Django REST Framework"],
  },
  {
    title: "Data & visualization",
    description: "Libraries for working with data, analysis, and clear visualizations.",
    skills: ["NumPy", "Pandas", "Matplotlib"],
  },
  {
    title: "Testing",
    description: "Tools for validating behavior and keeping applications reliable.",
    skills: ["unittest", "pytest"],
  },
  {
    title: "Frontend development",
    description: "Core web technologies for building responsive user interfaces.",
    skills: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    title: "APIs & databases",
    description: "API design, data access, and relational and document databases.",
    skills: ["REST APIs", "SQL", "SQLAlchemy", "Snowflake", "PostgreSQL", "MongoDB"],
  },
  {
    title: "Tools & delivery",
    description: "Tools for API workflows, version control, and team collaboration.",
    skills: ["Postman", "Git", "Jira", "Azure DevOps"],
  },
  {
    title: "AI & generative AI",
    description: "Knowledge of modern AI patterns for retrieval and tool-using systems.",
    skills: ["LLMs", "RAG", "AI agents"],
  },
];

function Skills() {
  return (
    <div className="page-shell skills-page">
      <header className="skills-header">
        <p className="skills-kicker"></p>
        <h1>
          My technical <em>toolkit.</em>
        </h1>
        <p>
          Technologies and tools I use across application development, data,
          testing, delivery, and AI.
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
