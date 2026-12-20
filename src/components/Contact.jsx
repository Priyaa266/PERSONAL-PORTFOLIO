
import { motion } from "framer-motion";
import { Mail, MapPin, Send, Github, Linkedin } from "lucide-react";

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);

    const name = data.get("name");
    const email = data.get("email");
    const subject = data.get("subject");
    const message = data.get("message");

    const mailto = `mailto:your-email@example.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    )}`;

    window.location.href = mailto;
  };

  return (
    <section className="section" id="contact">
      <div className="section-heading">
        <p>LET'S CONNECT</p>
        <h2>Contact <span>Me.</span></h2>
      </div>

      <div className="contact-container">
        <motion.div
          className="glass-card contact-info"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h3>Let's work together!</h3>

          <p>
            Have a project idea or an opportunity?
            I would love to connect with you.
          </p>

          <div className="contact-item">
            <Mail />
            <div>
              <strong>Email</strong>
              <p>your-email@example.com</p>
            </div>
          </div>

          <div className="contact-item">
            <MapPin />
            <div>
              <strong>Location</strong>
              <p>Tamil Nadu, India</p>
            </div>
          </div>

          <div className="social-links">
            <a href="https://github.com/Priyaa266" target="_blank" rel="noreferrer">
              <Github />
            </a>
            <a href="https://www.linkedin.com/in/s-priyadharshini-4b8975377?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noreferrer">
              <Linkedin />
            </a>
          </div>
        </motion.div>

        <motion.form
          className="glass-card contact-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            required
          />

          <textarea
            name="message"
            rows="5"
            placeholder="Write your message..."
            required
          />

          <button type="submit" className="btn primary-btn">
            Send Message <Send size={18} />
          </button>
        </motion.form>
      </div>
    </section>
  );
}

export default Contact;
