import "../styles/profile.css";
import { NavLink } from "react-router-dom";
import {
  ArrowUpRight,
  Braces,
  Cloud,
  Database,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";

function Profile() {
  return (
    <div className="page-shell profile-page">
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Available for impactful opportunities</p>
          <h1>
            I build systems that are
            <span> reliable, scalable, intelligent.</span>
          </h1>
          <p className="hero-lede">
            Full-stack developer with 7+ years of experience engineering
            Python backends, responsive React interfaces, cloud deployments,
            and AI-powered solutions.
          </p>
          <div className="hero-actions">
            <NavLink className="primary-button" to="/projects">
              Explore experience <ArrowUpRight size={18} />
            </NavLink>
            <NavLink className="text-button" to="/contact">
              Let&apos;s work together
            </NavLink>
          </div>
        </div>

        <div className="hero-console" aria-label="Technology overview">
          <div className="console-top">
            <div className="console-dots"><span /><span /><span /></div>
            <span>stack.profile</span>
          </div>
          <div className="console-body">
            <p><span>const</span> developer = {'{'}</p>
            <p className="indent">role: <b>&quot;Full-Stack Engineer&quot;</b>,</p>
            <p className="indent">focus: <b>[&quot;AI&quot;, &quot;Cloud&quot;]</b>,</p>
            <p className="indent">status: <b>&quot;Always shipping&quot;</b></p>
            <p>{'};'}</p>
          </div>
          <div className="console-status">
            <span><i /> Systems operational</span>
            <span>7+ yrs</span>
          </div>
        </div>
      </section>

      <section className="capability-section" aria-labelledby="capabilities">
        <div className="section-heading">
          <p>01 / Expertise</p>
          <h2 id="capabilities">One stack. End to end.</h2>
        </div>
        <div className="capability-grid">
          <article className="capability-card">
            <div className="card-icon"><Braces size={22} /></div>
            <p className="card-label">Frontend</p>
            <h3>Interfaces that feel effortless</h3>
            <p>React, JavaScript, HTML and CSS designed for clarity, accessibility and responsive use.</p>
            <div className="tag-row"><span>React</span><span>JavaScript</span><span>Responsive UI</span></div>
          </article>
          <article className="capability-card">
            <div className="card-icon"><Terminal size={22} /></div>
            <p className="card-label">Backend</p>
            <h3>APIs built to perform</h3>
            <p>FastAPI, Flask and Django services with secure, maintainable REST architectures.</p>
            <div className="tag-row"><span>Python</span><span>REST</span><span>Microservices</span></div>
          </article>
          <article className="capability-card">
            <div className="card-icon"><Database size={22} /></div>
            <p className="card-label">Data</p>
            <h3>Data-ready applications</h3>
            <p>Reliable models and queries across PostgreSQL, SQL Server and Snowflake.</p>
            <div className="tag-row"><span>SQL</span><span>Snowflake</span><span>Pandas</span></div>
          </article>
          <article className="capability-card">
            <div className="card-icon"><Cloud size={22} /></div>
            <p className="card-label">Deployment</p>
            <h3>Ship with confidence</h3>
            <p>Dockerized workflows, CI/CD pipelines and cloud-ready application delivery.</p>
            <div className="tag-row"><span>Docker</span><span>CI/CD</span><span>Cloud</span></div>
          </article>
          <article className="capability-card">
            <div className="card-icon"><Sparkles size={22} /></div>
            <p className="card-label">AI</p>
            <h3>Smarter product experiences</h3>
            <p>Generative AI and intelligent automation designed around real business outcomes.</p>
            <div className="tag-row"><span>Generative AI</span><span>ML</span><span>Automation</span></div>
          </article>
          <article className="capability-card">
            <div className="card-icon"><ShieldCheck size={22} /></div>
            <p className="card-label">Quality</p>
            <h3>Reliable by design</h3>
            <p>Automated testing, clear standards and maintainable code keep products dependable as they grow.</p>
            <div className="tag-row"><span>Testing</span><span>Code Quality</span><span>Maintainability</span></div>
          </article>
        </div>
      </section>

      <section className="career-strip">
        <div>
          <p>What I bring</p>
          <h2>From architecture to production.</h2>
        </div>
        <p>
          I turn complex requirements into practical software—connecting
          interfaces, services, data and infrastructure while keeping
          quality, scale and maintainability in focus.
        </p>
      </section>
      </div>
  );
}

export default Profile;