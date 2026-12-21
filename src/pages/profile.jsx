import "../styles/Profile.css";

function Profile() {
  return (
    <div className="profile-container">
      <div className="hero-section">
        <h2>Hello, I'm Manikanteswar Reddy 👋</h2>

        <p className="intro">
          Experienced Backend Developer with over 7 years of expertise in
          building scalable web applications, enterprise solutions, and
          high-performance APIs using Python technologies.
        </p>
      </div>

      <div className="profile-grid">
        <div className="card">
          <h3>💼 Experience</h3>

          <p>
            Worked across multiple domains including Telecommunications,
            Network Management, Enterprise Automation, Data Engineering,
            and Web Application Development.
          </p>

          <p>
            Delivered business-critical solutions for large-scale enterprise
            platforms and backend systems.
          </p>
        </div>

        <div className="card">
          <h3>🚀 Technical Expertise</h3>

          <ul>
            <li>Python</li>
            <li>FastAPI</li>
            <li>Flask</li>
            <li>REST APIs</li>
            <li>SQL Server</li>
            <li>PostgreSQL</li>
            <li>Microservices</li>
          </ul>
        </div>

        <div className="card">
          <h3>☁️ Cloud & Deployment</h3>

          <p>
            Passionate about application deployment, cloud architecture,
            Docker, CI/CD pipelines, infrastructure automation, and
            scalable production environments.
          </p>
        </div>

        <div className="card">
          <h3>🤖 AI & Future Technologies</h3>

          <p>
            Exploring Artificial Intelligence, Generative AI, Machine
            Learning integrations, and intelligent automation solutions
            to build smarter applications.
          </p>
        </div>
      </div>

      <div className="career-section">
        <h3>🎯 Career Objective</h3>

        <p>
          My goal is to leverage my backend engineering expertise while
          continuously expanding into Cloud, DevOps, and AI-driven
          technologies. I enjoy solving complex challenges, designing
          scalable architectures, and building innovative products that
          create meaningful business impact.
        </p>
      </div>
    </div>
  );
}

export default Profile;