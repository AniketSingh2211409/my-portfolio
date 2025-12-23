import { motion } from "framer-motion";
import "../styles/contact.css";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <h2 className="section-title">Contact</h2>

      <motion.p
        className="contact-text"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Open to internships, full-time roles, freelance work and collaborations.
      </motion.p>

      <motion.form
        className="contact-form"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <input type="text" placeholder="Your Name" />
        <input type="email" placeholder="Your Email" />
        <textarea placeholder="Your Message"></textarea>

        <button type="submit">Send Message</button>
      </motion.form>

      <div className="contact-links">
        <a href="mailto:aniketsingh2211409@gmail.com">Email</a>
        <a href="https://www.linkedin.com/in/aniket-singh-507b22259/" target="_blank">
          LinkedIn
        </a>
        <a href="https://github.com/AniketSingh2211409" target="_blank">
          GitHub
        </a>
      </div>
    </section>
  );
}
