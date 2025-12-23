import { motion } from "framer-motion";
import "../styles/about.css";

const About = () => {
  return (
    <section id="about" className="about">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        About Me
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        I’m a Computer Science student and passionate developer focused on building
        scalable, high-performance web applications.  
        Strong in **DSA, C++, JavaScript**, and full-stack development with real-world
        projects and problem-solving mindset.
      </motion.p>
    </section>
  );
};

export default About;
