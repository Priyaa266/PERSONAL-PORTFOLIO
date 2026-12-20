
import { motion } from "framer-motion";
import { ExternalLink, Wallet, Flower2, CloudSun, Store } from "lucide-react";

const projects = [
  {
    title: "Personal Expense Calculator",
    description:
      "A web application for managing income, expenses, categories, savings and financial summaries.",
    icon: <Wallet />,
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "Flower Shop Website",
    description:
      "A responsive flower shopping website with products, cart management and checkout flow.",
    icon: <Flower2 />,
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "Weather Dashboard",
    description:
      "A weather application that displays weather information based on the searched city using an API.",
    icon: <CloudSun />,
    tags: ["HTML", "CSS", "API"],
  },
  {
    title: "Local Shop Management",
    description:
      "A shop management dashboard for products, stock, orders, sales, delivery and billing.",
    icon: <Store />,
    tags: ["HTML", "CSS", "JavaScript"],
  },
];

function Projects() {
  return (
    <section className="section" id="projects">
      <div className="section-heading">
        <p>MY RECENT WORK</p>
        <h2>Featured <span>Projects.</span></h2>
      </div>

      <div className="projects-container">
        {projects.map((project, index) => (
          <motion.div
            className="project-card glass-card"
            key={project.title}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
            whileHover={{ y: -10 }}
          >
            <div className="project-icon">
              {project.icon}
              <ExternalLink size={18} />
            </div>

            <p className="project-number">
              PROJECT 0{index + 1}
            </p>

            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <div className="tags">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
