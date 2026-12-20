
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Download,
  ArrowUpRight,
  Code2,
} from "lucide-react";

const words = [
  "interactive web applications.",
  "responsive websites.",
  "creative digital experiences.",
  "full stack solutions.",
];

function Hero() {
  return (
    <section className="hero section" id="home">
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9 }}
      >
        <span className="availability">
          <span className="status-dot"></span>
          Fresher | Open to Opportunities
        </span>

        <p className="small-title">HELLO, I'M</p>

        <h1>Priyadharshini</h1>

        <h2>
          Full Stack <span>Web Developer.</span>
        </h2>

        <p className="hero-description">
          I am a Computer Science Engineering student and a Fresher
          passionate about building interactive web applications,
          responsive websites and meaningful digital experiences.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn primary-btn">
            Explore My Work <ArrowUpRight size={18} />
          </a>

          <a href="/resume.pdf" download className="btn secondary-btn">
            Download Resume <Download size={18} />
          </a>
        </div>

        <div className="social-links">
          <a href="https://github.com/Priyaa266" target="_blank" rel="noreferrer">
            <Github />
          </a>

          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
            <Linkedin />
          </a>
        </div>
      </motion.div>

      <motion.div
        className="profile-area"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="orbit orbit-one"><span /></div>
        <div className="orbit orbit-two"><span /></div>
        <div className="orbit orbit-three"><span /></div>

        <div className="profile-card">
          <div className="profile-ring">
            <img
              src="/profile.png"
              alt="Priyadharshini"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
            <Code2 className="profile-fallback" size={65} />
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
