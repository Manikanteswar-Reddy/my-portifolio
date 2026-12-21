import "../styles/contact.css";

function Contact() {
  return (
    <div className="contact-container">
      <div className="contact-header">
        <h2>Let's Connect</h2>

        <p>
          I'm always interested in discussing new opportunities,
          backend development projects, AI solutions, cloud
          technologies, and innovative ideas. Feel free to reach
          out if you'd like to collaborate or simply have a chat.
        </p>
      </div>

      <div className="contact-content">
        <div className="contact-card">
          <h3>📧 Email</h3>
          <p>manikanteswarreddy1@gmail.com</p>
        </div>

        <div className="contact-card">
          <h3>📱 Phone</h3>
          <p>+91 81069 27824</p>
        </div>

        <div className="contact-card">
          <h3>📍 Location</h3>
          <p>Hyderabad, Telangana, India</p>
        </div>

        <div className="contact-card">
          <h3>💼 LinkedIn</h3>
          <a
            href="https://linkedin.com/in/yourprofile"
            target="_blank"
            rel="noreferrer"
          >
            linkedin.com/in/yourprofile
          </a>
        </div>

        <div className="contact-card">
          <h3>🐙 GitHub</h3>
          <a
            href="https://github.com/Manikanteswar-Reddy"
            target="_blank"
            rel="noreferrer"
          >
            github.com/Manikanteswar-Reddy
          </a>
        </div>
      </div>
    </div>
  );
}

export default Contact;