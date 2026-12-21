import "../styles/projects.css";
import { ArrowUpRight, CalendarDays } from "lucide-react";

function Projects() {
  const experience = [
    {
      period: "Jun 2023 — Present",
      company: "Fractal Analytics",
      title: "Market Mix Modelling (MINE)",
      tech: ["FastAPI", "Python", "Snowflake", "SQL", "Pandas", "NumPy"],
      summary: "Backend platform for measuring and optimizing marketing investment effectiveness through statistical models and historical data.",
      highlights: ["Designed scalable backend architecture", "Built high-performance asynchronous REST APIs", "Optimized Snowflake queries and data pipelines"],
    },
    {
      period: "Oct 2021 — Jun 2023",
      company: "Netsmartz",
      title: "SD-WAN Management Platform",
      tech: ["Python", "Flask", "Swagger", "REST API", "CI/CD"],
      summary: "Network management APIs integrating Fortinet and Analyzer solutions for enterprise monitoring and device communication.",
      highlights: ["Delivered REST operations and Swagger documentation", "Implemented resilient logging and exception handling", "Worked in Agile CI/CD delivery cycles"],
    },
    {
      period: "Mar 2021 — Oct 2021",
      company: "Qualcomm",
      title: "Micro Benchmarks Framework",
      tech: ["Python", "Linux", "YAML", "Automation"],
      summary: "Scalable automation framework for benchmark workloads across DSP cores and hardware platforms.",
      highlights: ["Automated repository regression workflows", "Built build, execute and deployment scripts", "Delivered YAML-driven test configuration"],
    },
    {
      period: "Sep 2019 — Dec 2020",
      company: "UST Global",
      title: "One Stop Shop & Automation",
      tech: ["Python", "Django", "React-ready Web", "SQL", "Automation"],
      summary: "Enterprise portal for build management and project tracking, alongside hardware automation for platform testing.",
      highlights: ["Built Django modules, models and APIs", "Resolved production issues across the SDLC", "Automated Raspberry Pi and hardware test scenarios"],
    },
    {
      period: "May 2018 — Aug 2019",
      company: "Livewire Technologies",
      title: "Traffic & Vision Systems",
      tech: ["Python", "Embedded Systems", "Real-time Monitoring"],
      summary: "Intelligent traffic monitoring and control solutions for safer, more efficient urban movement.",
      highlights: ["Supported real-time monitoring components", "Worked on signal management and reporting", "Contributed to system maintenance"],
    },
  ];

  return (
    <div className="page-shell experience-page">
      <header className="experience-header">
        <p className="eyebrow"><span /> My Journey</p>
        <div>
          <h1>Turning complex problems into <em>powerful solutions.</em></h1>
          <p>
            Specializing in Python backend development, scalable APIs,
            database systems, and enterprise-grade applications.
          </p>
        </div>
      </header>
      <div className="experience-list">
        {experience.map((item, index) => (
          <article className="experience-card" key={item.title}>
            <div className="experience-meta">
              <span className="experience-index">{String(index + 1).padStart(2, "0")}</span>
              <span className="experience-period"><CalendarDays size={15} /> {item.period}</span>
              <span className="experience-company">{item.company}</span>
            </div>
            <div className="experience-content">
              <h2>{item.title}<ArrowUpRight size={22} /></h2>
              <p className="experience-summary">{item.summary}</p>
              <div className="tech-row">
                {item.tech.map((technology) => <span key={technology}>{technology}</span>)}
              </div>
              <ul>
                {item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Projects;