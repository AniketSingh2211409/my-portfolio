import { motion } from "framer-motion";
import "../styles/projects.css";

const projects = [
  {
    title: "WorkSync",
    desc: "A modern team collaboration & task management platform with real-time updates, authentication and scalable backend.",
    tech: ["React", "Node.js", "MongoDB", "Express"],
    link: "https://github.com/AniketSingh2211409/WorkSync"
  },
  {
    title: "ScanChain",
    desc: "Blockchain-based document verification system ensuring transparency, immutability and fraud prevention.",
    tech: ["Blockchain", "Ethereum", "React", "Smart Contracts"],
    link: "https://github.com/AniketSingh2211409/ScanChain"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="projects">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Projects
      </motion.h2>

      <div className="project-grid">
        {projects.map((p, i) => (
          <motion.div
            key={i}
            className="project-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            whileHover={{ scale: 1.05 }}
          >
            <h3>{p.title}</h3>
            <p>{p.desc}</p>

            <div className="tech">
              {p.tech.map((t, idx) => (
                <span key={idx}>{t}</span>
              ))}
            </div>

            <a href={p.link} target="_blank">View on GitHub →</a>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
