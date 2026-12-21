import "../styles/contact.css";
import { Code2, BriefcaseBusiness, Mail, MapPin, Phone, Send } from "lucide-react";

function Contact() {
  return (
    <div className="page-shell contact-page">
      <section className="contact-main">
        <div className="contact-copy">
          <p className="eyebrow"><span /> Start a conversation</p>
          <h1>Have a challenge?<br /><em>Let&apos;s solve it.</em></h1>
          <p>
            Open to full-stack products, backend engineering, cloud
            deployment and intelligent AI integrations.
          </p>
          <a
            className="primary-button"
            href="mailto:manikanteswarreddy1@gmail.com?subject=Portfolio%20Inquiry"
          >
            Send an email <Send size={18} />
          </a>
        </div>

        <div className="contact-details">
          <a href="mailto:manikanteswarreddy1@gmail.com" className="contact-row">
            <div className="contact-icon"><Mail size={20} /></div>
            <div><span>Email</span><strong>manikanteswarreddy1@gmail.com</strong></div>
          </a>
          <a href="tel:+918106927824" className="contact-row">
            <div className="contact-icon"><Phone size={20} /></div>
            <div><span>Phone</span><strong>+91 81069 27824</strong></div>
          </a>
          <div className="contact-row">
            <div className="contact-icon"><MapPin size={20} /></div>
            <div><span>Location</span><strong>Hyderabad, Telangana, India</strong></div>
          </div>
        </div>
      </section>

      <section className="social-section">
        <p>Find me online</p>
        <div>
          <a href="https://github.com/Manikanteswar-Reddy" target="_blank" rel="noreferrer">
            <Code2 size={19} /> GitHub <span>↗</span>
          </a>
          <a href="https://www.linkedin.com/in/manikanteswar-reddy-ramireddy-30a689262/" target="_blank" rel="noreferrer">
            <BriefcaseBusiness size={19} /> LinkedIn <span>↗</span>
          </a>
        </div>
      </section>
    </div>
  );
}

export default Contact;