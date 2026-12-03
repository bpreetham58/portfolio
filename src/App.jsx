import React, { useState, useEffect, useRef } from "react";
import ParticleBackground from "./ParticleBackground";
import PortraitParticles from "./PortraitParticles";
import me from "./assets/me.png"; // change to .jpeg if that's what you saved

import {
  FaJava,
  FaPython,
  FaReact,
  FaNodeJs,
  FaDocker,
  FaAws,
  FaGitAlt,
  FaBars,
  FaTimes,
  FaHtml5,
  FaCss3Alt,
  FaRobot,
  FaDatabase,
  FaTerminal,
  FaCubes,
  FaNetworkWired,
  FaProjectDiagram,
  FaMicrochip,
  FaGraduationCap,
  FaUniversity,
} from "react-icons/fa";

import {
  SiC,
  SiJavascript,
  SiTailwindcss,
  SiExpress,
  SiFastapi,
  SiSocketdotio,
  SiMongodb,
  SiMysql,
  SiPostman,
} from "react-icons/si";

const projects = [
  {
    id: 1,
    name: "OpportUnity",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200",
    short: "AI-powered job recommendation platform for specially-abled individuals.",
    tech: ["React.js", "TailwindCSS", "MongoDB", "Firebase"],
    details: [
      "Users can specify disabilities, skills, preferred location and salary expectations.",
      "Government-issued PwD certificate verification.",
      "AI-powered personalized job matching.",
      "Built-in resume generator.",
      "Accessible user interface focused on inclusivity.",
      "Secure profile management and authentication.",
    ],
  },
  {
    id: 2,
    name: "GatherLink",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200",
    short: "Campus engagement platform connecting clubs and students.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.IO"],
    details: [
      "Clubs can post stories, highlights and announcements.",
      "Students can react, comment and bookmark posts.",
      "Instant downloadable event certificates.",
      "Real-time chat using Socket.IO.",
      "JWT authentication and Bcrypt security.",
      "Centralized dashboard for engagement.",
    ],
  },
  {
    id: 3,
    name: "FinPredict",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200",
    short: "AI-powered financial market prediction system.",
    tech: ["Python", "FastAPI", "FinBERT", "Docker", "MongoDB"],
    details: [
      "Microservices architecture.",
      "Financial news crawler.",
      "FinBERT sentiment analysis.",
      "Financial signal generation.",
      "REST API architecture.",
      "Scalable and interpretable market insights.",
    ],
  },
];

const skills = [
  {
    title: "Languages",
    items: [
      { name: "Java", icon: <FaJava /> },
      { name: "Python", icon: <FaPython /> },
      { name: "C", icon: <SiC /> },
      { name: "JavaScript", icon: <SiJavascript /> },
    ],
  },
  {
    title: "Frontend",
    items: [
      { name: "React.js", icon: <FaReact /> },
      { name: "HTML", icon: <FaHtml5 /> },
      { name: "CSS", icon: <FaCss3Alt /> },
      { name: "TailwindCSS", icon: <SiTailwindcss /> },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", icon: <FaNodeJs /> },
      { name: "Express.js", icon: <SiExpress /> },
      { name: "FastAPI", icon: <SiFastapi /> },
      { name: "Socket.IO", icon: <SiSocketdotio /> },
    ],
  },
  {
    title: "Database & Tools",
    items: [
      { name: "MongoDB", icon: <SiMongodb /> },
      { name: "MySQL", icon: <SiMysql /> },
      { name: "Git", icon: <FaGitAlt /> },
      { name: "Docker", icon: <FaDocker /> },
      { name: "AWS", icon: <FaAws /> },
      { name: "Postman", icon: <SiPostman /> },
    ],
  },
  {
    title: "AI",
    ai: true,
    items: [
      { name: "Generative AI", icon: <FaRobot /> },
      { name: "RAG", icon: <FaDatabase /> },
      { name: "Prompt Engineering", icon: <FaTerminal /> },
    ],
  },
  {
    title: "Academic Coursework",
    items: [
      { name: "Object Oriented Programming", icon: <FaCubes /> },
      { name: "Computer Networks", icon: <FaNetworkWired /> },
      { name: "Database Management Systems", icon: <FaDatabase /> },
      { name: "Data Structures", icon: <FaProjectDiagram /> },
      { name: "Operating Systems", icon: <FaMicrochip /> },
    ],
  },
];

/* ---------- scroll helpers ---------- */

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen];
}

function Reveal({ as: Tag = "div", delay = 0, className = "", children, ...rest }) {
  const [ref, seen] = useInView();
  return (
    <Tag
      ref={ref}
      className={`reveal ${seen ? "in" : ""} ${className}`}
      style={{ "--d": `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

function ScrollProgress() {
  const ref = useRef(null);
  useEffect(() => {
    const f = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      ref.current.style.transform = `scaleX(${h > 0 ? window.scrollY / h : 0})`;
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return <div className="scroll-progress" ref={ref} />;
}

function Snow() {
  const cv = useRef(null);
  useEffect(() => {
    const canvas = cv.current;
    const section = canvas.parentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    let W = 0, H = 0, dpr = 1, raf = 0, visible = false, alpha = 0, flakes = [];

    const spawn = () => ({
      x: Math.random() * W,
      y: -Math.random() * H * 1.1, // start above the section so the snow visibly begins
      r: (0.6 + Math.random() * 1.7) * dpr,
      vy: (0.45 + Math.random() * 1.0) * dpr,
      ph: Math.random() * 6.28,
      sw: (0.15 + Math.random() * 0.5) * dpr,
      a: 0.35 + Math.random() * 0.55,
    });

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = canvas.clientWidth, ch = canvas.clientHeight;
      W = canvas.width = Math.round(cw * dpr);
      H = canvas.height = Math.round(ch * dpr);
      const count = Math.min(170, Math.max(60, Math.round(cw / 9)));
      flakes = Array.from({ length: count }, spawn);
    };

    const loop = () => {
      alpha += ((visible ? 1 : 0) - alpha) * 0.04;
      ctx.clearRect(0, 0, W, H);
      if (!visible && alpha < 0.01) { raf = 0; return; }
      for (const f of flakes) {
        f.ph += 0.012;
        f.x += Math.sin(f.ph) * f.sw;
        f.y += f.vy;
        if (f.y > H + 6) { f.y = -6; f.x = Math.random() * W; }
        ctx.fillStyle = `rgba(255,255,255,${f.a * alpha})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, 6.2832);
        ctx.fill();
      }
      raf = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(loop);
    });
    const ro = new ResizeObserver(resize);
    resize();
    io.observe(section);
    ro.observe(section);
    return () => { io.disconnect(); ro.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  return <canvas className="snow" ref={cv} aria-hidden="true" />;
}

function SkillCard({ skill, delay }) {
  const [open, setOpen] = useState(false);
  return (
    <Reveal
      delay={delay}
      className={`glass-card skill-card ${skill.ai ? "ai-card" : ""} ${open ? "open" : ""}`}
    >
      <button
        className="skill-head"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="skill-title">{skill.title}</span>
        <span className="skill-count">{skill.items.length}</span>
        <span className="skill-plus" aria-hidden="true" />
      </button>

      <div className="skill-body">
        <div className="skill-body-inner">
          <div className="skill-tags">
            {skill.items.map((item, j) => (
              <span key={item.name} className="tag skill-tag" style={{ "--i": j }}>
                <span className="skill-icon">{item.icon}</span>
                {item.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  );
}

/* ---------- app ---------- */

function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [ringRef, ringIn] = useInView(0.4);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <div className="app">
      {/* Animated particle background */}
      <ParticleBackground />
      <ScrollProgress />

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-container">
          <h2 className="logo">Preetham B</h2>

          <div className={`nav-links ${menuOpen ? "active" : ""}`}>
            <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
            <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
            <a href="#education" onClick={() => setMenuOpen(false)}>Education</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          </div>

          <button
            className="menu-btn"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" className="hero">
        <PortraitParticles src={me} />

        <div className="hero-meta hero-meta-l">Full Stack Developer</div>
        <div className="hero-meta hero-meta-r"><i /> Open to work</div>

        <div className="hero-left">
          <p>
            Building scalable web apps, AI-powered platforms and modern user
            experiences.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">View Projects</a>
            <a href="#contact" className="secondary-btn">Hire Me</a>
          </div>
        </div>

        <h1 className="hero-name">
          Preetham <em>B</em><span className="dot">.</span>
        </h1>
      </section>

      {/* SKILLS */}
      <section id="skills" className="skills-section">
        <Snow />
        <Reveal as="h2" className="section-title">Skills &amp; Technologies</Reveal>
        <p className="skills-hint">Tap a card to drop its skills.</p>

        <div className="skills-grid">
          {skills.map((skill, i) => (
            <SkillCard key={skill.title} skill={skill} delay={(i % 3) * 120} />
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects">
        <Reveal as="h2" className="section-title">Featured Projects</Reveal>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <Reveal
              key={project.id}
              delay={(i % 2) * 150}
              className="glass-card project-card"
              onClick={() => setSelectedProject(project)}
            >
              <img src={project.image} alt={project.name} />
              <h3>{project.name}</h3>
              <p>{project.short}</p>
              <button className="view-btn" aria-label={`View ${project.name}`}>
                View Details
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education">
        <Reveal as="h2" className="section-title">Education</Reveal>

        <Reveal className="glass-card edu-card">
          <div className="edu-icon">
            <FaGraduationCap />
          </div>

          <div className="edu-body">
            <span className="edu-label"> 2022 — 2026</span>
            <h3>The National Institute Of Engineering</h3>
            <p>B.E in Information Science &amp; Engineering</p>

            <div className="edu-meta">
              <span className="tag skill-tag">
                <span className="skill-icon"><FaUniversity /></span>
                Mysuru, Karnataka
              </span>
            </div>

            <div className="edu-sem">
              <div className="edu-dots">
                {Array.from({ length: 8 }).map((_, i) => (
                  <i key={i} />
                ))}
              </div>
              <small>8 / 8 SEMESTERS</small>
            </div>
          </div>

          <div
            ref={ringRef}
            className="edu-cgpa"
            style={{ "--deg": ringIn ? `${8.74 * 36}deg` : "0deg" }}
          >
            <strong>8.74</strong>
            <small>CGPA</small>
          </div>
        </Reveal>
      </section>

      {/* ACHIEVEMENTS */}
      <section>
        <Reveal as="h2" className="section-title">Achievements</Reveal>

        <div className="achievements-grid">
          <Reveal className="glass-card" delay={0}>
            <h3>🏆 Hackfest'25 Finalist</h3>
            <p>Selected among 600 teams at national-level hackathon.</p>
          </Reveal>

          <Reveal className="glass-card" delay={150}>
            <h3>🥉 HaccVerse'25</h3>
            <p>Secured 3rd Place in Open Innovation Category.</p>
          </Reveal>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact">
        <Reveal as="h2" className="section-title">Let's Connect</Reveal>

        <Reveal className="contact-buttons" delay={150}>
          <a href="mailto:bpreetham58@gmail.com">Email</a>
          <a href="tel:+918073797732">Call</a>
          <a
            href="https://www.linkedin.com/in/preetham-b-9b8671263/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </Reveal>
      </section>

      {/* MODAL */}
      {selectedProject && (
        <div className="project-modal" onClick={() => setSelectedProject(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="close-btn"
              aria-label="Close"
              onClick={() => setSelectedProject(null)}
            >
              ✕
            </button>

            <img src={selectedProject.image} alt={selectedProject.name} />
            <h2>{selectedProject.name}</h2>
            <p>{selectedProject.short}</p>

            <h3>Key Features</h3>
            <ul>
              {selectedProject.details.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="tech-tags">
              {selectedProject.tech.map((tech) => (
                <span key={tech} className="tag">{tech}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;