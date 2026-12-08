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

// Original vector concept previews (not screenshots of the live apps).
// Embedded as image URLs so no extra assets or external requests are needed.
const previewImage = (title, subtitle, accent, content) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 400" font-family="Arial, sans-serif">
      <defs>
        <pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="#ffffff" opacity=".12"/>
        </pattern>
        <linearGradient id="bg" x2="1" y2="1">
          <stop stop-color="#212121"/><stop offset="1" stop-color="#0b0b0b"/>
        </linearGradient>
      </defs>
      <rect width="720" height="400" fill="url(#bg)"/>
      <rect width="720" height="400" fill="url(#dots)"/>
      <rect x="22" y="22" width="676" height="356" rx="20" fill="#111" stroke="#414141"/>
      <circle cx="45" cy="48" r="5" fill="${accent}"/>
      <circle cx="61" cy="48" r="5" fill="#444"/><circle cx="77" cy="48" r="5" fill="#444"/>
      <text x="676" y="52" text-anchor="end" font-size="12" letter-spacing="2" fill="#999">PROJECT / CONCEPT</text>
      <path d="M22 68H698" stroke="#343434"/>
      <text x="45" y="106" fill="#fff" font-size="29" font-weight="700">${title}</text>
      <text x="45" y="130" fill="#aaa" font-size="13">${subtitle}</text>
      ${content}
    </svg>`)}`;

const projectPreviews = {
  opportunity: previewImage("OpportUnity", "Accessible careers / AI job matching", "#77d9bd", `
    <rect x="45" y="151" width="630" height="42" rx="9" fill="#202522" stroke="#3b5148"/>
    <circle cx="65" cy="170" r="6" fill="none" stroke="#77d9bd" stroke-width="2"/>
    <path d="M69 175l5 5" stroke="#77d9bd" stroke-width="2"/>
    <text x="86" y="177" font-size="14" fill="#e0e8e4">Find your next opportunity</text>
    <rect x="552" y="159" width="114" height="26" rx="6" fill="#77d9bd"/>
    <text x="609" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#11271e">AI MATCH</text>
    ${["Frontend Developer", "Data Analyst", "Software Engineer"].map((role, i) => `
      <rect x="${45 + i * 213}" y="207" width="204" height="144" rx="10" fill="#1b1b1b" stroke="#373737"/>
      <rect x="${60 + i * 213}" y="221" width="29" height="29" rx="7" fill="#29483e"/>
      <path d="M${67+i*213} 235h15m-11-5v10" stroke="#77d9bd" stroke-width="2" stroke-linecap="round"/>
      <text x="${60 + i * 213}" y="271" font-size="14" fill="#f2f2f2" font-weight="700">${role}</text>
      <text x="${60 + i * 213}" y="290" font-size="12" fill="#aaa">Accessible opportunities</text>
      <rect x="${60 + i * 213}" y="305" width="170" height="6" rx="3" fill="#343434"/>
      <rect x="${60 + i * 213}" y="305" width="${135-i*16}" height="6" rx="3" fill="#77d9bd"/>
      <text x="${60 + i * 213}" y="332" fill="#77d9bd" font-size="12">Explore match ↗</text>
    `).join("")}
  `),
  gatherlink: previewImage("GatherLink", "Campus clubs / events / real-time community", "#a99aff", `
    <rect x="45" y="151" width="166" height="200" rx="10" fill="#1a1a1a" stroke="#373737"/>
    <text x="60" y="175" fill="#a99aff" font-size="12" font-weight="700">YOUR CAMPUS</text>
    ${["Community feed", "Club directory", "Events", "Messages"].map((label, i) => `
      <rect x="55" y="${187+i*34}" width="146" height="28" rx="6" fill="${i===0?"#332c4b":"#212121"}"/>
      <circle cx="67" cy="${201+i*34}" r="4" fill="${i===0?"#a99aff":"#777"}"/>
      <text x="80" y="${205+i*34}" font-size="12" fill="#ddd">${label}</text>`).join("")}
    <rect x="222" y="151" width="271" height="200" rx="10" fill="#1a1a1a" stroke="#373737"/>
    <circle cx="245" cy="175" r="11" fill="#a99aff"/>
    <text x="264" y="180" font-size="13" font-weight="700" fill="#fff">Tech Club</text>
    <rect x="235" y="195" width="245" height="101" rx="8" fill="#332c4b"/>
    <circle cx="449" cy="219" r="37" stroke="#a99aff" fill="none" opacity=".45"/>
    <path d="M403 283l32-56 38 56z" fill="#a99aff" opacity=".25"/>
    <text x="249" y="231" font-size="12" letter-spacing="2" fill="#c9c0ff">CAMPUS EVENT</text>
    <text x="249" y="259" font-size="25" font-weight="700" fill="#fff">Hackathon</text>
    <text x="239" y="322" font-size="13" fill="#a99aff">♡ Like     ◇ Comment     ↗ Share</text>
    <rect x="504" y="151" width="171" height="200" rx="10" fill="#1a1a1a" stroke="#373737"/>
    <text x="518" y="175" fill="#a99aff" font-size="12" font-weight="700">LIVE CHAT</text>
    ${["Hey team!", "Event is live!", "See you there."].map((msg,i)=>`
      <rect x="${i===1?533:517}" y="${190+i*40}" width="126" height="29" rx="8" fill="${i===1?"#40355f":"#282828"}"/>
      <text x="${i===1?543:527}" y="${208+i*40}" font-size="12" fill="#eee">${msg}</text>`).join("")}
    <rect x="517" y="317" width="145" height="23" rx="6" fill="#222" stroke="#444"/>
    <text x="526" y="332" fill="#999" font-size="11">Write a message…</text>
  `),
  finpredict: previewImage("FinPredict", "Financial intelligence / FinBERT sentiment", "#f0bc70", `
    <rect x="45" y="151" width="404" height="200" rx="10" fill="#1a1a1a" stroke="#373737"/>
    <text x="61" y="177" font-size="14" fill="#fff" font-weight="700">Market signal / illustrative</text>
    <text x="433" y="177" text-anchor="end" font-size="12" fill="#f0bc70">AI FORECAST</text>
    <path d="M65 201H430M65 235H430M65 269H430M65 303H430" stroke="#373737" stroke-dasharray="4 5"/>
    <path d="M65 292L93 274L121 283L149 239L177 260L205 248L233 268L261 219L289 234L317 205L345 222L345 319H65Z" fill="#f0bc70" opacity=".12"/>
    <polyline points="65,292 93,274 121,283 149,239 177,260 205,248 233,268 261,219 289,234 317,205 345,222" fill="none" stroke="#f0bc70" stroke-width="3" stroke-linejoin="round"/>
    <polyline points="345,222 373,209 401,218 430,191" fill="none" stroke="#f0bc70" stroke-width="2.5" stroke-dasharray="6 5"/>
    <path d="M345 188V319" stroke="#777" stroke-dasharray="3 4"/>
    <text x="65" y="336" font-size="11" fill="#aaa">Historical</text><text x="430" y="336" text-anchor="end" font-size="11" fill="#aaa">Forecast</text>
    <rect x="460" y="151" width="215" height="200" rx="10" fill="#1a1a1a" stroke="#373737"/>
    <text x="476" y="176" font-size="13" font-weight="700" fill="#fff">News sentiment</text>
    <circle cx="567" cy="229" r="32" fill="none" stroke="#343434" stroke-width="11"/>
    <circle cx="567" cy="229" r="32" fill="none" stroke="#77d9bd" stroke-width="11" stroke-dasharray="105 201" transform="rotate(-90 567 229)"/>
    <circle cx="567" cy="229" r="32" fill="none" stroke="#f0bc70" stroke-width="11" stroke-dasharray="47 201" stroke-dashoffset="-108" transform="rotate(-90 567 229)"/>
    <text x="567" y="233" text-anchor="middle" font-size="11" fill="#ddd">FinBERT</text>
    ${[["Positive","#77d9bd"],["Neutral","#f0bc70"],["Negative","#999"]].map(([label,color],i)=>`
      <circle cx="481" cy="${284+i*21}" r="4" fill="${color}"/>
      <text x="493" y="${288+i*21}" fill="#ddd" font-size="12">${label}</text>`).join("")}
  `),
};

const projects = [
  {
    id: 1,
    name: "OpportUnity",
    image: projectPreviews.opportunity,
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
    image: projectPreviews.gatherlink,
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
    image: projectPreviews.finpredict,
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

function useInView(threshold = 0.15, repeat = false) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && e.intersectionRatio >= threshold) {
          setSeen(true);
          if (!repeat) io.disconnect();
        } else if (repeat && e.intersectionRatio === 0) {
          setSeen(false);
        }
      },
      { threshold: repeat ? [0, threshold] : threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, repeat]);
  return [ref, seen];
}

function Reveal({ as: Tag = "div", delay = 0, className = "", children, ...rest }) {
  const [ref, seen] = useInView(0.15, true);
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

const skillCategoryIcons = [
  <FaTerminal />, <FaReact />, <FaNodeJs />,
  <FaDatabase />, <FaRobot />, <FaGraduationCap />,
];

function SkillsExplorer() {
  const [active, setActive] = useState(null);
  const total = skills.reduce((sum, skill) => sum + skill.items.length, 0);

  return (
    <>
      <Reveal className="skills-toolbar" delay={70}>
        <p className="skills-hint">Select a category to explore its technologies.</p>
        <span className="skills-summary">{skills.length} categories <i /> {total} skills</span>
      </Reveal>
      <div className="skills-grid">
        {skills.map((skill, i) => (
          <SkillCard
            key={skill.title}
            skill={skill}
            index={i}
            open={active === i}
            onToggle={() => setActive(current => current === i ? null : i)}
          />
        ))}
      </div>
    </>
  );
}

function SkillCard({ skill, index, open, onToggle }) {
  const panelId = `skill-panel-${index}`;
  const triggerId = `skill-trigger-${index}`;
  return (
    <Reveal
      delay={(index % 3) * 95}
      className={`glass-card skill-card ${skill.ai ? "ai-card" : ""} ${open ? "open" : ""}`}
    >
      <button
        id={triggerId}
        type="button"
        className="skill-head"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
      >
        <span className="skill-category-icon" aria-hidden="true">{skillCategoryIcons[index]}</span>
        <span className="skill-heading">
          <span className="skill-index">{String(index + 1).padStart(2, "0")} / CATEGORY</span>
          <span className="skill-title">{skill.title}</span>
          <span className="skill-count">{skill.items.length} technologies</span>
        </span>
        <span className="skill-plus" aria-hidden="true" />
      </button>
      <div id={panelId} role="region" aria-labelledby={triggerId} aria-hidden={!open} className="skill-body">
        <div className="skill-body-inner">
          <div className="skill-details">
            <span className="skill-details-label">TECH STACK <i /></span>
            <ul className="skill-tiles">
              {skill.items.map((item, j) => (
                <li key={item.name} className="skill-tile" style={{ "--i": j }}>
                  <span className="skill-icon" aria-hidden="true">{item.icon}</span>
                  <span>{item.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

const pages = [
  ["home", "Home"], ["skills", "Skills"], ["projects", "Projects"],
  ["education", "Education"], ["achievements", "Achievements"], ["contact", "Contact"],
];

function PageNavigation() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const navBottom = document.querySelector(".navbar")?.getBoundingClientRect().bottom || 0;
      const center = (navBottom + window.innerHeight) / 2;
      let next = pages[0][0];
      let closest = Infinity;
      for (const [id] of pages) {
        const rect = document.getElementById(id)?.getBoundingClientRect();
        if (!rect) continue;
        const distance = Math.max(rect.top - center, center - rect.bottom, 0);
        if (distance < closest) { closest = distance; next = id; }
      }
      setActive(next);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(schedule) : null;
    const app = document.querySelector(".app");
    if (app) observer?.observe(app);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer?.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <nav className="page-navigation" aria-label="Portfolio pages">
      <span className="page-number">{String(pages.findIndex(([id]) => id === active) + 1).padStart(2, "0")}</span>
      {pages.map(([id, label]) => (
        <a key={id} href={`#${id}`} aria-label={label} title={label}
          aria-current={active === id ? "location" : undefined} className={active === id ? "active" : ""}>
          <span className="page-dot" />
        </a>
      ))}
      <span className="page-number">{String(pages.length).padStart(2, "0")}</span>
    </nav>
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
      <PageNavigation />

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-container">
          <h2 className="logo">Preetham B</h2>

          <div className={`nav-links ${menuOpen ? "active" : ""}`}>
            <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
            <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
            <a href="#education" onClick={() => setMenuOpen(false)}>Education</a>
            <a href="#achievements" onClick={() => setMenuOpen(false)}>Achievements</a>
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
      <section id="skills" className="skills-section" data-slide="left">
        <Snow />
        <Reveal as="h2" className="section-title">Skills &amp; Technologies</Reveal>
        <SkillsExplorer />
      </section>

      {/* PROJECTS */}
      <section id="projects" data-slide="right">
        <Reveal as="h2" className="section-title">Featured Projects</Reveal>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <Reveal
              key={project.id}
              delay={(i % 2) * 150}
              className="glass-card project-card"
              onClick={() => setSelectedProject(project)}
            >
              <img src={project.image} alt={`${project.name} illustrated interface preview`} />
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
      <section id="education" data-slide="left">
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
      <section id="achievements" data-slide="right">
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
      <section id="contact" className="contact" data-slide="left">
        <Reveal as="h2" className="section-title">Let's Connect</Reveal>

        <Reveal className="contact-buttons" delay={150}>
          <a href="mailto:bpreetham58@gmail.com">Email</a>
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

            <img src={selectedProject.image} alt={`${selectedProject.name} illustrated interface preview`} />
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
