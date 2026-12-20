
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Code2, Menu, X, Sun, Moon, Download,
  Mail, MapPin, ArrowUpRight,
  GraduationCap, Laptop, BookOpen, ExternalLink,
  Send, Sparkles, Database, Globe, Monitor
} from "lucide-react";
import "./App.css";

const skills = [
  { name: "HTML", icon: Code2, type: "Frontend" },
  { name: "CSS", icon: Monitor, type: "Frontend" },
  { name: "JavaScript", icon: Globe, type: "Frontend" },
  { name: "React JS", icon: Code2, type: "Frontend" },
  { name: "Java", icon: Laptop, type: "Programming" },
  { name: "Node.js", icon: Code2, type: "Backend" },
  { name: "Express.js", icon: Globe, type: "Backend" },
  { name: "MongoDB", icon: Database, type: "Database" },
];

const projects = [
  {
    title: "Personal Expense Calculator",
    description:
      "A web application for managing income, expenses, categories, savings and financial summaries.",
    tags: ["HTML", "CSS", "JavaScript"],
    icon: "₹",
    number: "01",
  },
  {
    title: "Flower Shop Website",
    description:
      "A responsive flower shopping website with products, cart management and quantity selection.",
    tags: ["HTML", "CSS", "JavaScript"],
    icon: "✿",
    number: "02",
  },
  {
    title: "Weather Dashboard",
    description:
      "A weather application that displays weather information based on a searched city using an API.",
    tags: ["HTML", "CSS", "API"],
    icon: "☁",
    number: "03",
  },
  {
    title: "Local Shop Management",
    description:
      "A shop management dashboard for products, stock, orders, sales, delivery and billing.",
    tags: ["HTML", "CSS", "JavaScript"],
    icon: "▣",
    number: "04",
  },
  {
    title: "Movie Explorer",
    description:
      "A React application for browsing and discovering movies with their key details.",
    tags: ["React", "JavaScript", "API"],
    icon: "▶",
    number: "05",
  },
  {
    title: "Todo List",
    description:
      "A full-stack task manager built with a React frontend and a Node.js, Express and MongoDB backend.",
    tags: ["React", "Node.js", "Express.js", "MongoDB"],
    icon: "✓",
    number: "06",
  },
];

const sectionAnimation = {
  hidden: { opacity: 0, y: 45 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7 },
  },
};

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [typedText, setTypedText] = useState("");

  const words = [
    "interactive web applications.",
    "responsive websites.",
    "creative digital experiences.",
    "full stack solutions.",
  ];

  useEffect(() => {
    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer;

    const type = () => {
      const currentWord = words[wordIndex];

      if (!deleting) {
        charIndex++;
        setTypedText(currentWord.substring(0, charIndex));

        if (charIndex === currentWord.length) {
          deleting = true;
          timer = setTimeout(type, 1300);
          return;
        }
      } else {
        charIndex--;
        setTypedText(currentWord.substring(0, charIndex));

        if (charIndex === 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
        }
      }

      timer = setTimeout(type, deleting ? 40 : 75);
    };

    timer = setTimeout(type, 500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section");

      sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 180) {
          setActiveSection(section.id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = ["Home", "About", "Skills", "Projects", "Contact"];

  const handleContact = (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    const name = data.get("name");
    const email = data.get("email");
    const subject = data.get("subject");
    const message = data.get("message");

    const recipient = "spriyadharshini26102006@gmail.com";

    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;

    window.location.href =
      `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <main className={darkMode ? "portfolio dark" : "portfolio light"}>

      {/* NAVBAR */}

      <header className="header">
        <a href="#home" className="logo">
          Priyadharshini S<span>.</span>
        </a>

        <nav className={menuOpen ? "navbar show" : "navbar"}>
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={
                activeSection === item.toLowerCase() ? "active" : ""
              }
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="icon-btn"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <button
            className="icon-btn menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* HOME */}

      <section className="hero section" id="home">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="availability">
            <span className="status-dot"></span>
            Available for opportunities
          </div>

          <p className="small-title">HELLO, I'M</p>

          <h1>Priyadharshini S</h1>

          <h2 className="role">
            Full Stack Web Developer
          </h2>

          <h3 className="typing-line">
            Fresher | I build <span>{typedText}</span>
            <span className="cursor">|</span>
          </h3>

          <p className="hero-description">
            A Computer Science Engineering student passionate
            about creating modern, responsive and meaningful
            digital experiences using technology.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn primary-btn">
              Explore My Work <ArrowUpRight size={17} />
            </a>

            <a href="/PRIYADHARSHINI_S_RESUME.. copy.pdf" download
              className="btn secondary-btn">
              <Download size={17} /> Download Resume
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <h3>Now</h3>
              <span>LEARNING</span>
            </div>
            <div>
              <h3>6+</h3>
              <span>PROJECTS</span>
            </div>
            <div>
              <h3>∞</h3>
              <span>LEARNING</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="profile-area"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
        >
          <div className="orbit orbit-one"><span /></div>
          <div className="orbit orbit-two"><span /></div>
          <div className="orbit orbit-three"><span /></div>

          <div className="profile-card">
            <img src="/IMG-20261219-WA0000.jpg" alt="Priyadharshini" />
          </div>

          <div className="floating-tag tag-html">
            <Code2 size={16} /> HTML
          </div>
          <div className="floating-tag tag-js">
            <Globe size={16} /> JavaScript
          </div>
          <div className="floating-tag tag-java">
            <Laptop size={16} /> Java
          </div>
        </motion.div>
      </section>

      {/* ABOUT */}

      <motion.section
        className="section"
        id="about"
        variants={sectionAnimation}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        <div className="section-heading">
          <p>01 — ABOUT</p>
          <h2>A little bit <span>about me.</span></h2>
        </div>

        <div className="about-container">
          <div className="glass-card about-text">
            <div className="card-icon"><Sparkles /></div>
            <h3>Turning ideas into experiences.</h3>

            <p>
              I am a Computer Science Engineering student
              interested in Full Stack Web Development and Data.
              I enjoy learning new technologies and building
              practical projects that solve real-world problems.
            </p>

            <p>
              My approach is simple — understand the problem,
              design a clean solution and continuously improve
              it through learning and experimentation.
            </p>
          </div>

          <div className="about-cards">
            <div className="glass-card mini-card">
              <GraduationCap />
              <div>
                <small>EDUCATION</small>
                <h3>B.E. Computer Science</h3>
                <p>KCET · Currently learning</p>
              </div>
            </div>

            <div className="glass-card mini-card">
              <Laptop />
              <div>
                <small>FOCUS</small>
                <h3>Full Stack Development</h3>
                <p>Frontend · Backend · Data</p>
              </div>
            </div>

            <div className="glass-card mini-card">
              <BookOpen />
              <div>
                <small>BEYOND CODE</small>
                <h3>Writing & Creativity</h3>
                <p>Ideas · Journaling · Exploring</p>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* SKILLS */}

      <motion.section
        className="section"
        id="skills"
        variants={sectionAnimation}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <div className="section-heading">
          <p>02 — SKILLS</p>
          <h2>Tools I use to <span>create.</span></h2>
        </div>

        <div className="skills-container">
          <div className="glass-card learning-card">
            <Sparkles size={35} />
            <h3>Always learning.</h3>
            <p>
              Technology keeps evolving, and so do I.
              I continuously improve my programming,
              development and problem-solving skills.
            </p>
            <h4>Learning mindset <span>100%</span></h4>
            <div className="progress">
              <div className="progress-bar full"></div>
            </div>
          </div>

          <div className="skill-grid">
            {skills.map((skill, index) => {
              const Icon = skill.icon;

              return (
                <motion.div
                  className="glass-card skill-card"
                  key={skill.name}
                  whileHover={{ y: -7, scale: 1.02 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="skill-icon"><Icon /></div>
                  <div>
                    <h3>{skill.name}</h3>
                    <p>{skill.type}</p>
                  </div>
                  <span className="skill-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* PROJECTS */}

      <motion.section
        className="section"
        id="projects"
        variants={sectionAnimation}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <div className="section-heading">
          <p>03 — PROJECTS</p>
          <h2>Things I've <span>built.</span></h2>
        </div>

        <div className="projects-container">
          {projects.map((project) => (
            <motion.div
              className="glass-card project-card"
              key={project.number}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="project-top">
                <span>{project.number}</span>
                <ArrowUpRight />
              </div>

              <div className="project-art">
                <div>{project.icon}</div>
              </div>

              <small>WEB APPLICATION</small>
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
      </motion.section>

      {/* CONTACT */}

      <motion.section
        className="section"
        id="contact"
        variants={sectionAnimation}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <div className="section-heading">
          <p>04 — CONTACT</p>
          <h2>Let's build <span>something.</span></h2>
        </div>

        <div className="contact-container">
          <div className="glass-card contact-info">
            <div className="card-icon"><Mail /></div>
            <h3>Have an idea?</h3>
            <p>
              Whether it is a project, collaboration,
              internship opportunity or simply a conversation,
              my inbox is open.
            </p>

            <div className="contact-item">
              <Mail />
              <div>
                <small>EMAIL</small>
                <p>spriyadharshini26102006@gmail.com</p>
              </div>
            </div>

            <div className="contact-item">
              <MapPin />
              <div>
                <small>LOCATION</small>
                <p>Tamil Nadu, India</p>
              </div>
            </div>

            <div className="social-links">
              <a href="https://github.com/Priyaa266" target="_blank" rel="noreferrer">
                <Code2 /> GitHub <ExternalLink size={13} />
              </a>
              <a href="https://www.linkedin.com/in/s-priyadharshini-4b8975377/" target="_blank" rel="noopener noreferrer">
                <Globe /> LinkedIn <ExternalLink size={13} />
              </a>
            </div>
          </div>

          <form className="glass-card contact-form" onSubmit={handleContact}>
            <label>Your Name</label>
            <input name="name" type="text" placeholder="Enter your name" required />

            <label>Email Address</label>
            <input name="email" type="email" placeholder="Enter your email" required />

            <label>Subject</label>
            <input name="subject" type="text" placeholder="What would you like to discuss?" required />

            <label>Message</label>
            <textarea name="message" rows="5" placeholder="Write your message..." required />

            <button type="submit" className="btn primary-btn">
              Open Email to Send <Send size={17} />
            </button>
          </form>
        </div>
      </motion.section>

      <footer>
        <p>© 2026 Priyadharshini S. Designed with React JS & creativity.</p>
        <a href="#home">Back to top ↑</a>
      </footer>

    </main>
  );
}

export default App;
