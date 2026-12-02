import { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sent

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Hook this up to your email/service of choice (EmailJS, Formspree, etc.)
    setStatus("sent");
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <section id="contact" className="section contact">
      <div className="section-inner contact__inner">
        <div className="contact__info">
          <span className="section-eyebrow">✉️ Contact</span>
          <h2 className="section-title">Let's build something together</h2>
          <p className="section-subtitle">
            Have a project, an internship opportunity, or just want to talk
            code? My inbox is always open. 💡
          </p>

          <div className="contact__details">
            <div className="contact__detail">
              <span>📧</span>
              <div>
                <p className="contact__detail-label">Email</p>
                <a
                  className="contact__detail-value"
                  href="mailto:JaswithaAthipatla@gmail.com"
                >
                  JaswithaAthipatla@gmail.com
                </a>
              </div>
            </div>
            <div className="contact__detail">
              <span>📞</span>
              <div>
                <p className="contact__detail-label">Phone</p>
                <a className="contact__detail-value" href="tel:+918019479488">
                  (+91) 80194 79488
                </a>
              </div>
            </div>
            <div className="contact__detail">
              <span>📍</span>
              <div>
                <p className="contact__detail-label">Location</p>
                <p className="contact__detail-value">Andhra Pradesh, India</p>
              </div>
            </div>
          </div>
        </div>

        <form className="contact__form" onSubmit={handleSubmit}>
          <div className="contact__field">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="contact__field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="contact__field">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="Tell me about your project..."
              value={formData.message}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn--primary contact__submit">
            {status === "sent" ? "Message Sent ✅" : "Send Message 🚀"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
