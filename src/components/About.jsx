
import { motion } from "framer-motion";
import { GraduationCap, Code2, Brain, Lightbulb } from "lucide-react";

function About() {
  return (
    <section className="section" id="about">
      <div className="section-heading">
        <p>GET TO KNOW ME</p>
        <h2>About <span>Me.</span></h2>
      </div>

      <div className="about-container">
        <motion.div
          className="glass-card about-text"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h3>Computer Science Student & Developer</h3>

          <p>
            I am Priyadharshini, a B.E. Computer Science Engineering
            student at KCET, expected to graduate in 2027.
          </p>

          <p>
            I am passionate about Full Stack Web Development and
            enjoy building practical projects using HTML, CSS,
            JavaScript, React and Java.
          </p>

          <p>
            I believe in continuous learning, exploring new
            technologies and improving my problem-solving skills
            through real-world projects.
          </p>
        </motion.div>

        <div className="about-cards">
          {[
            {
              icon: <GraduationCap />,
              title: "Education",
              description: "B.E. Computer Science | 2027",
            },
            {
              icon: <Code2 />,
              title: "Career Focus",
              description: "Full Stack Web Development",
            },
            {
              icon: <Brain />,
              title: "Technical Interest",
              description: "Frontend, Backend & Data",
            },
            {
              icon: <Lightbulb />,
              title: "Mindset",
              description: "Learning & Creating",
            },
          ].map((item, index) => (
            <motion.div
              className="glass-card mini-card"
              key={item.title}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >
              <span>{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
