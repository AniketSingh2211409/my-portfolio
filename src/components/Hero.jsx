import { motion } from "framer-motion";
import "../styles/hero.css";

const Hero = () => {
  return (
    <motion.section
      className="hero"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
    >
      {/* LEFT CONTENT */}
      <div className="hero-left">
        <motion.h1
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Hi, I’m <span>Aniket Singh</span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.35, duration: 0.6 }}
        >
          Frontend / Full-Stack Developer | SDE-1
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55, duration: 0.6 }}
        >
          I build fast, scalable and modern web applications with strong
          foundations in DSA, C++, JavaScript and Full-Stack development.
        </motion.p>

        {/* BUTTONS */}
        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.5 }}
        >
          <a href="#projects" className="btn primary">
            View Projects
          </a>

          <a href="#contact" className="btn secondary">
            Contact Me
          </a>

          <a
            href="https://drive.google.com/file/d/1jbc8Q5ZWSPwlBEGoDm1tWfeUtRyV74rr/view?usp=sharing"
            target="_blank"
            rel="noreferrer"
            className="btn outline"
          >
            Download Resume
          </a>
        </motion.div>
      </div>

      {/* RIGHT SIDE – PREMIUM GLOW CIRCLE (NO IMAGE) */}
      <motion.div
        className="hero-right"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4, duration: 0.7 }}
        whileHover={{ scale: 1.05 }}
      >
        <div className="hero-circle"></div>
      </motion.div>
    </motion.section>
  );
};

export default Hero;
