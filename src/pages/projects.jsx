import "../styles/Projects.css";

function Projects() {
  return (
    <div className="projects-container">
      <h2>Professional Experience</h2>

      <div className="project-card">
        <h3>Market Mix Modelling (MINE)</h3>
        <span className="company">
          Fractal Analytics | June 2023 - Present
        </span>

        <p className="tech">
          FastAPI • Python • Snowflake • SQL • Pandas • NumPy
        </p>

        <p>
          Developed backend services for a Market Mix Modelling platform
          that helps organizations measure and optimize the effectiveness
          of marketing investments. The platform leverages statistical
          models and historical data to identify the impact of various
          marketing channels on business outcomes.
        </p>

        <ul>
          <li>
            Designed scalable backend architecture and selected
            technologies for project implementation.
          </li>
          <li>
            Developed high-performance REST APIs using FastAPI.
          </li>
          <li>
            Optimized API performance using asynchronous programming.
          </li>
          <li>
            Created and optimized Snowflake SQL queries for data analysis.
          </li>
          <li>
            Collaborated with Data Engineering teams for data pipeline
            optimization.
          </li>
        </ul>
      </div>

      <div className="project-card">
        <h3>SD-WAN Management Platform</h3>
        <span className="company">
          Netsmartz | Oct 2021 - June 2023
        </span>

        <p className="tech">
          Python • Flask • Swagger • REST API • CI/CD
        </p>

        <p>
          Developed backend APIs for an SD-WAN platform that integrates
          with external systems including Fortinet and Analyzer solutions.
          The platform enables efficient network management, monitoring,
          and communication between enterprise networking devices and
          user-facing applications.
        </p>

        <ul>
          <li>
            Developed RESTful APIs using Flask framework.
          </li>
          <li>
            Implemented GET, POST, PUT, and DELETE operations.
          </li>
          <li>
            Integrated Swagger for API documentation and testing.
          </li>
          <li>
            Designed logging and exception handling mechanisms.
          </li>
          <li>
            Worked in Agile environments with CI/CD pipelines.
          </li>
          <li>
            Ensured code quality using Pylint standards.
          </li>
        </ul>
      </div>

      <div className="project-card">
        <h3>Micro Benchmarks Framework (MBFW)</h3>
        <span className="company">
          Qualcomm | March 2021 - Oct 2021
        </span>

        <p className="tech">
          Python • Linux • YAML • Automation
        </p>

        <p>
          Contributed to an automation framework designed for creating and
          executing scalable benchmark workloads across DSP cores and
          hardware platforms. The framework provided flexible workload
          configuration and performance analysis capabilities.
        </p>

        <ul>
          <li>
            Automated complete regression workflows across multiple repositories.
          </li>
          <li>
            Developed scripts for cloning, building, running and deployment.
          </li>
          <li>
            Worked extensively with YAML-based configurations.
          </li>
          <li>
            Generated build artifacts and test execution reports.
          </li>
        </ul>
      </div>

      <div className="project-card">
        <h3>One Stop Shop (OSS)</h3>
        <span className="company">
          UST Global | Sep 2019 - Dec 2020
        </span>

        <p className="tech">
          Python • Django • HTML • CSS • JavaScript • SQL
        </p>

        <p>
          Developed an internal enterprise portal that centralized build
          management, reporting, dashboard generation, and project
          tracking activities for engineering teams.
        </p>

        <ul>
          <li>
            Developed frontend and backend modules using Django.
          </li>
          <li>
            Built database models and APIs using Django ORM.
          </li>
          <li>
            Implemented new features and resolved production issues.
          </li>
          <li>
            Participated in the complete SDLC from design to deployment.
          </li>
        </ul>
      </div>

      <div className="project-card">
        <h3>Idaville Automation Framework</h3>
        <span className="company">
          UST Global | Sep 2019 - Dec 2020
        </span>

        <p className="tech">
          Python • Automation • Raspberry Pi • Testing Frameworks
        </p>

        <p>
          Automation platform developed to simplify hardware platform
          configuration, testing, boot management, and validation
          processes.
        </p>

        <ul>
          <li>
            Developed automation scripts using DTAF framework.
          </li>
          <li>
            Worked with Raspberry Pi, relay systems and hardware devices.
          </li>
          <li>
            Designed reusable automation components and testing scenarios.
          </li>
          <li>
            Executed large-scale automated test suites using CAF tools.
          </li>
        </ul>
      </div>

      <div className="project-card">
        <h3>Traffic Light Control & Surrounding Vision System</h3>
        <span className="company">
          Livewire Technologies | May 2018 - Aug 2019
        </span>

        <p className="tech">
          Python • Embedded Systems • Traffic Management
        </p>

        <p>
          Worked on intelligent traffic monitoring and control solutions
          designed to improve road safety, optimize traffic flow, and
          reduce congestion in urban environments.
        </p>

        <ul>
          <li>
            Contributed to system development and maintenance.
          </li>
          <li>
            Worked with real-time monitoring components.
          </li>
          <li>
            Supported traffic signal management and reporting features.
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Projects;