import "../styles/skills.css";

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <h2 className="section-title">Skills</h2>

      <div className="skills-grid">
        <div className="skill-card">
          <h3>Frontend</h3>
          <p>HTML, CSS, JavaScript, React</p>
        </div>

        <div className="skill-card">
          <h3>Backend</h3>
          <p>Node.js, Express, MongoDB</p>
        </div>

        <div className="skill-card">
          <h3>Programming</h3>
          <p>C, C++, Python</p>
        </div>

        <div className="skill-card">
          <h3>Core CS</h3>
          <p>DSA, OOPs, DBMS</p>
        </div>
      </div>
    </section>
  );
}
