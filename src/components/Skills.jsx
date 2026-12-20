
import { motion } from "framer-motion";
import {
  Code2,
  Palette,
  Braces,
  Coffee,
  Atom,
  Server,
  Database,
} from "lucide-react";

const skills = [
  { name: "HTML", level: 90, icon: <Code2 /> },
  { name: "CSS", level: 85, icon: <Palette /> },
  { name: "JavaScript", level: 75, icon: <Braces /> },
  { name: "Java", level: 80, icon: <Coffee /> },
  { name: "React", level: 65, icon: <Atom /> },
  { name: "Node.js", level: 60, icon: <Server /> },
  { name: "MongoDB", level: 60, icon: <Database /> },
];

function Skills() {
  return (
    <section className="section" id="skills">
      <div className="section-heading">
        <p>MY TECHNICAL ABILITIES</p>
        <h2>My <span>Skills.</span></h2>
      </div>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <motion.div
            className="glass-card skill-card"
            key={skill.name}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="skill-top">
              <span className="skill-icon">{skill.icon}</span>
              <span>{skill.name}</span>
              <strong>{skill.level}%</strong>
            </div>

            <div className="progress">
              <motion.div
                className="progress-bar"
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.2 }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
