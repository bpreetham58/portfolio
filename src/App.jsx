import React, { useState, useEffect, useRef } from "react";
import ParticleBackground from "./ParticleBackground";
import { useReducedMotion } from "motion/react";
import me from "./assets/home-portrait.webp";

import {
  FaJava,
  FaPython,
  FaReact,
  FaNodeJs,
  FaDocker,
  FaLinux,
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
  FaTrophy,
  FaMedal,
  FaUsers,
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
    short: "An AI-powered job recommendation platform designed for specially-abled individuals.",
    tech: ["React.js", "TailwindCSS", "MongoDB", "Firebase"],
    details: [
      "An AI-powered job recommendation platform designed for specially-abled individuals enabling them to specify multiple disabilities, skills, job preferences, desired location and expected salary for personalized opportunities.",
      "Job search is enabled only after completing the profile and uploading a valid government-issued PwD certificate.",
      "Built-in resume generator to help users create professional resumes based on their inputs.",
      "Implemented unit testing on authentication modules to verify user registration, login and validation logic.",
    ],
  },
  {
    id: 2,
    name: "GatherLink",
    image: projectPreviews.gatherlink,
    short: "A centralized campus engagement platform connecting clubs and students through posts, events, certificates and real-time chat.",
    tech: ["React.js", "Node.js", "MongoDB", "Express.js", "Socket.IO"],
    details: [
      "Clubs can post stories, highlights and news to keep students informed and connected. Students can react, comment and bookmark posts, fostering an active and vibrant campus community.",
      "Students instantly receive verified, downloadable certificates after attending events.",
      "Built a secure real-time one-on-one chat with live online/offline status and instant messaging using Socket.IO secured via JWT authentication, Bcrypt.js encryption, MongoDB storage and a responsive UI.",
      "A centralized dashboard helps clubs and students manage and stay engaged with all activities efficiently.",
    ],
  },
  {
    id: 3,
    name: "FinPredict",
    image: projectPreviews.finpredict,
    short: "A microservices-based financial prediction system integrating real-time financial news with structured market data using NLP and AI techniques.",
    tech: ["Python", "FastAPI", "FinBERT", "Docker", "MongoDB"],
    details: [
      "Designed a microservices-based financial prediction system integrating real-time financial news with structured market data using NLP and AI techniques.",
      "Implemented a web crawler to ingest and clean unstructured financial news articles.",
      "Used FinBERT sentiment analysis and rule-based event extraction to produce structured financial signals.",
      "Exposed insights through scalable REST APIs enabling transparent and interpretable market analysis.",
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
    title: "Databases & Tools",
    items: [
      { name: "MongoDB", icon: <SiMongodb /> },
      { name: "MySQL", icon: <SiMysql /> },
      { name: "Git", icon: <FaGitAlt /> },
      { name: "Docker", icon: <FaDocker /> },
      { name: "AWS", icon: <FaAws /> },
      { name: "Postman", icon: <SiPostman /> },
      { name: "Linux", icon: <FaLinux /> },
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

/* ---------- single runner: seated exit, run, seated entry ---------- */
const CAR_SPRITE = "data:image/webp;base64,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";
// One cel-shaded character: no photographic head pasted over the body.
function HeroHead() {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* High half-tied ponytail and layered nape, based on the new reference. */}
      <path d="M25.5 5.1Q20.3 1.5 17.1 4.3Q13.8 7.1 15.9 12.6Q16.3 8.7 18.6 7.6Q15.8 11.5 19.1 15Q18.1 11.2 21.4 9.2Q22.8 9.1 25.7 7.6Z" fill="#24221f" stroke="#111113" strokeWidth=".35"/>
      <path d="M24.6 5.5Q19.7 2.1 16.7 5.8Q15.3 7.8 16 9.9M24.1 6.4Q19.5 5.3 17.8 10.8M23.9 7.2Q20 7.4 19.4 11.3" stroke="#69615a" strokeWidth=".28" fill="none"/>
      <path d="M25.4 6.6Q22.7 9.6 22.3 14.6L21.2 18L24 15.6L23.6 19.3L26.3 16.4L26.9 19L28.4 14.4L29.3 8.2Z" fill="#282622" stroke="#151413" strokeWidth=".29"/>
      <path d="M25.4 9.1Q24.4 12.7 23.6 15.6M26.6 10.4L25.5 16.5" stroke="#625a52" strokeWidth=".26" fill="none"/>
      <path d="M24.8 4.7L26 6.4" stroke="#766b62" strokeWidth=".65"/>
      {/* Face and jaw. The jaw overlaps the upper neck, which is behind the shirt. */}
      <path d="M26.2 6.2Q28.5 3.8 31.8 4.6Q34.1 5.1 35.1 7.7L35.5 9.7L37.3 11.4L35.5 12L35.2 13.8Q34.5 15.1 32.3 16L29 15.2Q27.5 14.5 26.8 12.6L25.6 10.2Z" fill="url(#runner-skin)" stroke="#8b5a48" strokeWidth=".24"/>
      <path d="M26.6 8.6Q26.4 12.2 29 14.7L32.3 16L34.5 14.8L32.1 15.1L29.4 13.9L28.1 10Z" fill="#ac735d" opacity=".8"/>
      <path d="M31.3 6.2L33.3 6.3L34.6 8.6L33.3 9.2L31.9 8.5Z" fill="#f6c7a3" opacity=".65"/>
      <path d="M31.3 9.2Q33.1 8.1 35 8.8" stroke="#312321" strokeWidth=".64" fill="none"/>
      <path d="M31.8 9.8L34.9 9.3Q33.8 10.8 32.5 10.6Z" fill="#fff0db" stroke="#56382b" strokeWidth=".27"/>
      <ellipse cx="33.8" cy="9.85" rx=".47" ry=".63" fill="#da9a32"/>
      <path d="M34 9.45L34 10.15" stroke="#34261f" strokeWidth=".24"/>
      <path d="M35.4 11.5L34.7 11.8M32.6 12.8Q34 12.2 35.1 12.9" stroke="#81503c" strokeWidth=".25" fill="none"/>
      <path d="M32.4 13.1Q33.5 12.6 34.9 13" stroke="#4b3028" strokeWidth=".4" fill="none"/>
      <path d="M29.2 13.9L30.2 14.8L32.4 15.7L33.8 14.9L33.4 15.9L32.3 16.6L30.4 15.7Z" fill="#4b332c"/>
      <path d="M31.2 12.9L31.6 13.6M30.5 13.2L30.9 13.8M32 14L32.3 14.5" stroke="#6c4536" strokeWidth=".2"/>
      {/* Ear and layered swept-back hair. */}
      <path d="M27.4 9.4Q25.5 8.5 25.4 10.4Q25.7 12.4 27.2 12.3L28 10.8Z" fill="#d79b7d" stroke="#945e49" strokeWidth=".28"/>
      <path d="M26.1 10Q27.1 9.7 27.1 11.1" stroke="#9e614d" strokeWidth=".25" fill="none"/>
      {/* Broad swept crown and separated, long face-framing bangs. */}
      <path d="M24.8 10.8Q22.4 8.8 23.5 5.6Q24.8 2.2 28.5 1.7Q32.2 .6 35.1 3.2Q37.2 4.7 37.7 7.1L36.1 6.2Q36.5 9.1 35.4 11.6Q35.4 8.2 33.8 7.1Q34.2 10.1 31.7 12.7Q32.2 9.4 31.3 7.3Q29.9 8.9 28.1 10.5L27.7 8.1Q26.1 8.8 25.2 11.4Z" fill="#292722" stroke="#141310" strokeWidth=".35"/>
      <path d="M24.5 5.8Q28.7 1.9 33.1 3.3M24.7 7.5Q28.7 4 34.8 4.5M26 8.4Q29.7 5.2 34 5.5M31.1 6.8Q32.5 9.2 31.8 11.7M34.5 6.4Q36.1 8.9 35.5 10.7" fill="none" stroke="#625a50" strokeWidth=".32"/>
      <path d="M33.7 5.5Q36.6 7.4 37.5 10.9Q38 13.1 36.8 14.4Q37.4 11.6 35.8 9.4L33.1 6.6Z" fill="#2c2824" stroke="#161513" strokeWidth=".23"/>
      <path d="M28.6 1.8Q30 -.3 33 .6M23.6 5.1Q20.8 2.6 18.6 4M35.2 3.2Q38.9 3.7 39.1 7.4M35.8 7.3Q39 9.7 38.5 12" stroke="#5e554b" fill="none" strokeWidth=".26"/>

    </g>
  );
}

function HeroPalette({ prefix }) {
  return <defs>
    <linearGradient id={`${prefix}-skin`} x1="0" y1="0" x2="1" y2=".7">
      <stop offset="0" stopColor="#d29a7b"/><stop offset=".48" stopColor="#efb991"/><stop offset="1" stopColor="#bf8265"/>
    </linearGradient>
    <linearGradient id={`${prefix}-neck`} x1="0" y1="0" x2=".9" y2="1">
      <stop offset="0" stopColor="#be846a"/><stop offset=".45" stopColor="#dfaa87"/><stop offset="1" stopColor="#efb991"/>
    </linearGradient>
    <linearGradient id={`${prefix}-shirt`} x1="0" y1="0" x2="1" y2=".45">
      <stop offset="0" stopColor="#c1beb9"/><stop offset=".32" stopColor="#ece8e2"/><stop offset=".65" stopColor="#faf6f1"/><stop offset="1" stopColor="#d8d3ce"/>
    </linearGradient>
    <linearGradient id={`${prefix}-pants`} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#121214"/><stop offset=".4" stopColor="#2b2b2d"/><stop offset=".65" stopColor="#1d1d20"/><stop offset="1" stopColor="#111113"/>
    </linearGradient>
  </defs>;
}

function RunnerCar({ idPrefix = "sport" }) {
  return (
    <div className="journey-car journey-car-back" data-car-name={idPrefix}>
      <svg viewBox="0 0 144 76" aria-hidden="true">
        <ellipse cx="72" cy="72" rx="66" ry="2.2" fill="#000" opacity=".34" />
        <image href={CAR_SPRITE} x="5" y="27.5" width="134" height="45" preserveAspectRatio="xMidYMid meet" />
      </svg>
    </div>
  );
}

function ScrollRunner() {
  const trackRef = useRef(null);
  const runnerRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current, runner = runnerRef.current;
    const ids = ['home', 'skills', 'projects', 'education', 'achievements', 'contact'];
    const sections = ids.map(id => document.getElementById(id));
    if (!track || !runner || sections.some(s => !s)) return;
    const root = document.documentElement;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const compact = window.matchMedia('(max-width: 900px), (pointer: coarse)');
    const useNativeScroll = () => reduced.matches || compact.matches;
    const titles = sections.map(s => s.querySelector('.cinematic-title'));
    const bodies = sections.map(s => s.querySelector('.scene-content'));
    const lengths = [0, 5550, 3500, 3350, 5050, 0];
    const SCENE_SPEED = 1.8;
    const MOBILE_SCENE_SPEED = 2.1;
    let mobilePlayed = -1, educationCapTaken = false;
    const effects = ['', 'crash', 'hammer', 'knowledge', 'victory'];
    let raf = 0, settleTimer = 0, active = 0, phase = null, current = null;
    let queued = null, gesture = null, lastWheel = -Infinity, disposed = false;
    const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
    const mix = (a, b, t) => a + (b - a) * t;
    const ease = t => { t = clamp(t); return t * t * (3 - 2 * t); };
    const part = (t, a, b) => ease((t - a) / (b - a));
    const blend = (a, b, t) => a.map((v, i) => mix(v, b[i], t));
    const neutral = [9, -9, 0, 0, 3, 9, 0];
    const seated = [-82, -92, 93, 87, -20, -53, 12];
    // Chair pose: thighs forward, lower legs down, hands relaxed near the lap.
    const workstationSeated = [-80, -87, 80, 87, -28, -18, 5];
    const oneFoot = [-80, -18, 90, 20, 22, -45, 24];
    const crouch = [-26, -14, 52, 35, 23, -22, 28];
    const set = (k, v) => track.style.setProperty(k, v);
    const px = (k, v) => set(k, `${v}px`);
    const scroll = y => window.scrollTo({ top: y, behavior: 'instant' });
    const navHeight = () => document.querySelector('.navbar')?.offsetHeight || 0;
    const topOf = i => Math.max(0, Math.min(sections[i].getBoundingClientRect().top + window.scrollY - navHeight(), root.scrollHeight - window.innerHeight));
    const bottomOf = i => Math.max(topOf(i), Math.min(sections[i].getBoundingClientRect().bottom + window.scrollY - window.innerHeight, root.scrollHeight - window.innerHeight));
    const pageAt = () => {
      const y = window.scrollY + navHeight() + 4;
      let page = 0;
      for (let i = 1; i < sections.length; i++) if (sections[i].getBoundingClientRect().top + window.scrollY <= y) page = i;
      if (window.scrollY >= root.scrollHeight - window.innerHeight - 2) page = 5;
      return page;
    };
    const setStage = (i, stage) => {
      if (!bodies[i]) return;
      sections[i].dataset.sceneStage = stage;
      if (stage === 'pending') {
        delete sections[i].dataset.stuntReveal;
        if(i===3) resetEducationCap();
      }
      if (stage === 'revealing') sections[i].dataset.stuntReveal = 'true';
      bodies[i].inert = stage !== 'ready';
    };
    const clearEffect = i => { if (titles[i]) delete titles[i].dataset.impact; };
    const impact = i => { if (titles[i] && !titles[i].dataset.impact) titles[i].dataset.impact = effects[i]; };
    const schedule = () => { if (!raf && !disposed) raf = requestAnimationFrame(frame); };
    const lock = on => { root.classList.toggle('cinematic-busy', on); };
    const resetFx = () => { track.dataset.fx = 'none'; track.dataset.prop = 'none'; track.dataset.medalFlight = 'false'; track.dataset.drifting = 'false'; track.dataset.hologram = 'false'; track.dataset.knowledge = 'false'; track.dataset.victory = 'false'; };
    const hide = () => { track.dataset.active = 'false'; track.dataset.wearingMedal = 'false'; track.dataset.wearingCap = 'false'; runner.dataset.running = 'false'; runner.dataset.walking = 'false'; runner.dataset.climbing = 'false'; runner.dataset.cardStanding = 'false'; runner.dataset.chairSeated = 'false'; resetFx(); };
    const geometry = () => {
      const w = root.clientWidth, h = window.innerHeight, nav = navHeight(), mobile = w < 760;
      const size = mobile ? 76 : 108, cw = Math.min(w - 12, mobile ? 124 : 178);
      const margin = mobile ? 7 : 25;
      const park = { x: Math.max(margin, w - size - margin), y: Math.max(nav + 3, h - size - 15) };
      const car = { x: Math.max(4, w - cw - margin), y: park.y + size * 60 / 64 - cw * 71 / 144 };
      return { w, h, nav, size, cw, margin, park, car };
    };
    const titleTarget = (i, g) => {
      const r = (titles[i].querySelector('span') || titles[i]).getBoundingClientRect();
      // Aim at the lettering, not a hard-coded viewport coordinate.
      const x = clamp(r.left + r.width * .60, 12, Math.max(12, g.w - 26));
      const y = clamp(r.top + r.height * .54, g.nav + 16, g.h - 30);
      return { x, y, r };
    };
    const base = g => ({ ...g.park, scale: 1, direction: -1, angles: neutral, opacity: 1, running: false, carX: g.car.x, carY: g.car.y, carOpacity: 0, carRot: 0, drifting: false, skid: 0, door: 0, wheel: 0, prop: 'none', medal: active === 4 && phase?.kind !== 'scroll' });
    const travel = (v, from, to, t) => {
      const k = ease(t);
      v.x = mix(from.x, to.x, k); v.y = mix(from.y, to.y, k) - Math.sin(k * Math.PI) * 8;
      v.direction = to.x >= from.x ? 1 : -1; v.running = t > 0 && t < 1;
    };
    // Read the live SVG chair anchors (including viewBox letterboxing and mobile scaling).
    const chairGeometry = g => {
      const svg = sections[4].querySelector('.achievement-workstation svg');
      const matrix = svg?.getScreenCTM();
      if (!matrix) return null;
      const seat = new DOMPoint(55, 158).matrixTransform(matrix);
      const floor = new DOMPoint(55, 199).matrixTransform(matrix);
      const scale = clamp((floor.y-seat.y)/(g.size*15.2/64), .62, 1.65);
      return { x: seat.x, y: seat.y, floor: floor.y, scale };
    };
    const chairPose = (v, g, chair, k, direction=1) => {
      const unit=g.size/64;
      const standingHip=chair.floor-24*unit*chair.scale;
      v.x=chair.x-unit*(direction<0?36:28);
      v.y=mix(standingHip,chair.y,k)-34*unit;
      v.scale=chair.scale; v.direction=direction;
      v.angles=blend(neutral,workstationSeated,k);
      v.running=false; v.walking=false; v.chairSeated=k>0;
      v.medal=true;
      return v;
    };
    const seatedRest = (v,g) => {
      const chair=chairGeometry(g);
      if(chair) chairPose(v,g,chair,1);
      return v;
    };
    const chairWalk = (v,g,chair,from,t,depart=false) => {
      const unit=g.size/64, k=ease(t);
      const standY=chair.floor-24*unit*chair.scale;
      const hipX=depart?mix(chair.x,g.park.x+28*unit,k):mix(from.x+36*unit,chair.x,k);
      const hipY=depart?mix(standY,g.park.y+34*unit,k):mix(from.y+34*unit,standY,k);
      v.direction=depart?1:-1; v.x=hipX-(depart?28:36)*unit;
      v.y=hipY-34*unit; v.scale=depart?mix(chair.scale,1,k):mix(1,chair.scale,k);
      v.running=t>0&&t<1; v.walking=v.running; v.medal=true;
    };
    const stairGeometry = g => {
      const svg=sections[3].querySelector('.education-staircase svg'), m=svg?.getScreenCTM();
      if(!m) return null;
      const points=[...svg.querySelectorAll('.stair-foothold')].map(el=>new DOMPoint(+el.getAttribute('cx'),+el.getAttribute('cy')).matrixTransform(m));
      return points.length>1?{points,scale:clamp(svg.getBoundingClientRect().width/300,.55,.83)}:null;
    };
    const stairPosition=(g,stairs,p,direction)=>{
      const points=stairs.points, j=clamp(p,0,1)*(points.length-1), i=Math.min(points.length-2,Math.floor(j)), k=j-i;
      const unit=g.size/64, pivot=direction<0?36:28;
      return {x:mix(points[i].x,points[i+1].x,k)-pivot*unit,y:mix(points[i].y,points[i+1].y,k)-(34+24*stairs.scale)*unit};
    };
    const stairClimb=(v,g,stairs,p,descending=false)=>{
      const j=clamp(p,0,1)*(stairs.points.length-1), i=Math.min(stairs.points.length-2,Math.floor(j));
      const dx=stairs.points[i+1].x-stairs.points[i].x;
      const direction=(descending?-dx:dx)>=0?1:-1;
      Object.assign(v,stairPosition(g,stairs,p,direction));
      v.scale=stairs.scale;v.direction=direction;v.running=false;
      v.climbing=p>0&&p<1;
      if(v.climbing){
        const step=j*Math.PI, a=Math.sin(step), b=Math.cos(step);
        v.angles=[-18-24*a,-18+24*a,14+25*Math.max(0,b),14+25*Math.max(0,-b),16*a,-16*a,5];
      }
    };
    const capArt=sections[3].querySelector(".graduation-hat");
    const resetEducationCap=()=>{
      educationCapTaken=false;
      if(capArt){
        capArt.dataset.capState="idle";
        capArt.style.removeProperty("--hat-x");
        capArt.style.removeProperty("--hat-y");
        capArt.style.removeProperty("--hat-scale");
      }
    };
    // Land on the ground directly beside the cap, never on the card border.
    const educationGround=(g,scale=1)=>{
      const r=capArt?.getBoundingClientRect();
      const x=r ? clamp(r.right+g.size*.10,g.size*.55,g.w-g.size*.48) : g.park.x+g.size*.5;
      const floor=clamp(r?r.bottom-5:g.h-15,g.nav+g.size,g.h-13);
      return {x,y:floor,scale};
    };
    const educationStand=(v,g,point,direction=-1)=>{
      const unit=g.size/64;
      v.x=point.x-(direction<0?36:28)*unit;
      v.y=point.y-(34+24.7*point.scale)*unit;
      v.scale=point.scale;v.direction=direction;v.running=false;
      v.angles=[0,0,0,0,3,9,0];v.cardStanding=false;
    };
    const educationDrop=(v,g,stairs,u)=>{
      const peak=stairs.points.at(-1), land=educationGround(g,1);
      const t=clamp(u);
      if(t===0){stairClimb(v,g,stairs,1);return;}
      const x=mix(peak.x,land.x,ease(t));
      const y=mix(peak.y,land.y,t*t)-Math.sin(Math.PI*t)*g.size*.19;
      educationStand(v,g,{x,y,scale:mix(stairs.scale,1,ease(t))},-1);
      v.angles=blend([0,0,0,0,3,9,0],[-30,24,42,30,-42,32,6],Math.sin(Math.PI*t));
      v.airborne=t<1;
    };
    const educationRest=(v,g)=>{
      educationStand(v,g,educationGround(g));
      v.capWorn=educationCapTaken;
    };
    const transferEducationCap=(v,g)=>{
      if(!capArt || v.capGrab===undefined || educationCapTaken)return;
      const t=clamp(v.capGrab), r=capArt.getBoundingClientRect();
      const source={x:r.left+r.width/2,y:r.top+r.height/2};
      const handMatrix=runner.querySelector(".runner-arm.runner-front")?.getScreenCTM();
      const headMatrix=runner.querySelector(".hero-graduation-cap")?.getScreenCTM();
      const hand=handMatrix?new DOMPoint(46.5,35.5).matrixTransform(handMatrix):source;
      const head=headMatrix?new DOMPoint(30,-1).matrixTransform(headMatrix):hand;
      const grabbing=t<.55;
      const k=grabbing?ease(t/.55):ease((t-.55)/.45);
      const from=grabbing?source:hand, to=grabbing?hand:head;
      const targetScale=clamp(26*g.size/64/Math.max(1,144*Math.min(r.width/216,r.height/154)),.08,.55);
      const scale=grabbing?mix(1,targetScale,k):targetScale;
      capArt.dataset.capState="collecting";
      capArt.style.setProperty("--hat-x",mix(from.x,to.x,k)-source.x+"px");
      capArt.style.setProperty("--hat-y",mix(from.y,to.y,k)-source.y+"px");
      capArt.style.setProperty("--hat-scale",String(scale));
      if(t>=1){
        capArt.dataset.capState="worn";
        educationCapTaken=true;
        v.capWorn=true;
      }
    };
    const exitPose = (v, g, cx, cy, u) => {
      const seatX = cx + g.cw * 73 / 144, seatY = cy + g.cw * 47 / 144;
      const outsideX = cx - g.size * .09, ground = cy + g.cw * 71 / 144;
      const standY = ground - g.size * 26 / 64;
      const stepX = mix(seatX, outsideX, .65);
      let hx, hy;
      if (u < .36) {
        const k = part(u, 0, .36); hx = mix(seatX, stepX, k); hy = mix(seatY, standY + g.size * .09, k);
        v.scale = mix(.55, .78, k); v.angles = blend(seated, oneFoot, k);
      } else if (u < .70) {
        const k = part(u, .36, .70); hx = mix(stepX, outsideX, k); hy = mix(standY + g.size * .09, standY + g.size * .10, k);
        v.scale = mix(.78, 1, k); v.angles = blend(oneFoot, crouch, k);
      } else {
        const k = part(u, .70, 1); hx = outsideX; hy = mix(standY + g.size * .10, standY, k);
        v.scale = 1; v.angles = blend(crouch, neutral, k);
      }
      v.direction = -1; v.x = hx - g.size * 36 / 64; v.y = hy - g.size * 34 / 64;
      return v;
    };
    // All prop geometry uses the same 64-unit hero rig, including the mirrored view.
    const rotatePoint = (p, pivot, degrees) => {
      const a = degrees * Math.PI / 180, x = p.x - pivot.x, y = p.y - pivot.y;
      return { x: pivot.x + x*Math.cos(a)-y*Math.sin(a), y: pivot.y + x*Math.sin(a)+y*Math.cos(a) };
    };
    const hammerReady = { x: 36, y: 25, angle: -38 };
    const hammerUp = { x: 30, y: 7, angle: -28 };
    const hammerHit = { x: 43, y: 26, angle: 105 };
    const hammerRest = { x: 32, y: 24, angle: -30 };
    const mixHammer = (a,b,k) => ({x:mix(a.x,b.x,k), y:mix(a.y,b.y,k), angle:mix(a.angle,b.angle,k)});
    const hammerPoint = (h, distance) => ({x:h.x+Math.sin(h.angle*Math.PI/180)*distance, y:h.y-Math.cos(h.angle*Math.PI/180)*distance});
    const hammerRig = runner.querySelector('.two-hand-hammer');
    const holo = track.querySelector('.scene-hologram');
    const holoNodes = [...holo.querySelectorAll('.holo-node')];
    const drawHammer = h => {
      const front = hammerPoint(h, 4), back = hammerPoint(h, -5);
      const arm = (shoulder, grip, bend) => {
        const dx=grip.x-shoulder.x, dy=grip.y-shoulder.y;
        const distance=Math.max(.01,Math.hypot(dx,dy));
        const segment=Math.max(8.8,distance/2+.12);
        const offset=Math.sqrt(Math.max(0,segment*segment-distance*distance/4));
        const sign=Math.sign(bend);
        const elbow={x:(shoulder.x+grip.x)/2-sign*dy/distance*offset,y:(shoulder.y+grip.y)/2+sign*dx/distance*offset};
        return `M${shoulder.x} ${shoulder.y}L${elbow.x} ${elbow.y}L${grip.x} ${grip.y}`;
      };
      for (const [name, shoulder, grip, bend] of [['back',{x:21.8,y:20.1},back,-4],['front',{x:34.4,y:21.1},front,5]]) {
        const d = arm(shoulder,grip,bend);
        hammerRig.querySelectorAll(`.hammer-${name}-arm`).forEach(p=>p.setAttribute('d',d));
        const hand = hammerRig.querySelector(`.hammer-${name}-hand`);
        hand.setAttribute('cx',grip.x); hand.setAttribute('cy',grip.y);
      }
      hammerRig.querySelector('.hammer-shaft').setAttribute('transform',`translate(${h.x} ${h.y}) rotate(${h.angle})`);
    };
    const holoFrame = (v,g,age) => {
      const alpha = part(age,0,.16)*(1-part(age,.78,1));
      track.dataset.hologram = String(age>=0 && age<1);
      holo.setAttribute('viewBox',`0 0 ${g.w} ${g.h}`);
      holo.style.opacity = String(alpha);
      const hand = rotatePoint(rotatePoint({x:47,y:36},{x:34.4,y:21.1},v.angles[5]),{x:28,y:34},v.angles[6]);
      const origin = {x:v.x+g.size*(v.direction<0?64-hand.x:hand.x)/64,y:v.y+g.size*hand.y/64};
      const hub = holo.querySelector('.holo-hub');
      hub.setAttribute('transform',`translate(${origin.x} ${origin.y-27}) scale(${part(age,0,.22)})`);
      if (!phase.holoTargets) phase.holoTargets = [...sections[1].querySelectorAll('.constellation-node')].map(node => {
        const r=node.getBoundingClientRect();
        return {x:r.left+r.width/2,y:r.top+r.height/2};
      });
      holoNodes.forEach((node,j)=>{
        const target=phase.holoTargets[j]; if(!target)return;
        const k=part(age,.15+j*.045,.68+j*.045);
        const x=mix(origin.x,target.x,k), y=mix(origin.y-27,target.y,k);
        const line=node.querySelector('path'); line.setAttribute('d',`M${origin.x} ${origin.y-27}L${origin.x} ${y}H${x}`);
        const chip=node.querySelector('g'); chip.setAttribute('transform',`translate(${x} ${y}) scale(${mix(.25,1,k)})`);
        node.style.opacity=String(part(age,.12+j*.045,.32+j*.045));
      });
    };
    const victoryFx = track.querySelector('.scene-victory');
    // Fly one gold medal from the heading onto the hero's shirt.
    const flyMedal = (t, v, g, progress) => {
      const k = ease(clamp(progress));
      const chestX = v.x + g.size * (v.direction < 0 ? 34 : 30) / 64;
      const chestY = v.y + g.size * 27 / 64;
      const medalScale = mix(1, .29 * g.size / 108, k);
      track.dataset.medalFlight = String(progress >= 0 && progress < 1);
      px('--medal-x-0', mix(t.x, chestX, k));
      px('--medal-y-0', mix(t.y, chestY - 6 * medalScale, k) - Math.sin(Math.PI*k)*32);
      set('--medal-scale-0', medalScale);
    };
    const victoryFrame = (v,g,elapsed) => {
      const age = (elapsed-1640)/1500;
      track.dataset.victory = String(age>=0 && age<1);
      victoryFx.setAttribute('viewBox',`0 0 ${g.w} ${g.h}`);
      victoryFx.style.opacity=String(part(age,0,.10)*(1-part(age,.78,1)));
      const x=v.x+g.size*.52, y=v.y-g.size*.12;
      victoryFx.querySelectorAll('.victory-particle').forEach((p,j)=>{
        const a=j*2.399963, r=(24+(j%7)*11)*part(age,0,.8);
        const dx=Math.cos(a)*r,dy=Math.sin(a)*r+45*age*age;
        p.setAttribute('transform',`translate(${x+dx} ${y+dy}) rotate(${j*37+age*120})`);
      });
    };
    const draw = (v, g) => {
      track.dataset.active = 'true';
      px('--runner-size', g.size); px('--car-width', g.cw);
      px('--runner-x', v.x); px('--runner-y', v.y); set('--runner-scale', v.scale);
      set('--runner-pivot', `${g.size * (v.direction < 0 ? 36 : 28) / 64}px ${g.size * 34 / 64}px`);
      px('--car-x', v.carX); px('--car-y', v.carY); set('--car-opacity', v.carOpacity);
      set('--car-rotation', `${v.carRot || 0}deg`);
      set('--car-squeeze', v.carSqueeze ?? 1);
      set('--race-wheel-angle', `${v.wheel}deg`);
      const steer = v.steer || 0;
      set('--front-wheel-width', 1 - .48 * steer);
      set('--front-wheel-shift', `${3 * steer}px`);
      set('--front-tread-opacity', steer);
      set('--car-skid-opacity', v.skid || 0);
      set('--door-scale', Math.max(.12, 1 - v.door * .88)); set('--door-skew', `${-v.door * 17}deg`);
      runner.style.opacity = String(v.opacity); runner.style.setProperty('--runner-direction', v.direction);
      runner.dataset.running = String(v.running);
      runner.dataset.walking = String(!!v.walking);
      runner.dataset.climbing = String(!!v.climbing);
      runner.dataset.cardStanding = String(!!v.cardStanding);
      runner.dataset.chairSeated = String(!!v.chairSeated);
      ['back-leg','front-leg','back-knee','front-knee','back-arm','front-arm','torso'].forEach((k, i) => runner.style.setProperty(`--pose-${k}`, `${v.angles[i]}deg`));
      if (v.prop === 'hammer') drawHammer(v.hammer || hammerRest);
      track.dataset.prop = v.prop; track.dataset.wearingMedal = String(active === 4 && phase?.kind !== 'scroll' && v.medal); track.dataset.drifting = String(!!v.drifting);
      runner.dataset.airborne=String(!!v.airborne);
      transferEducationCap(v,g);
      track.dataset.wearingCap=String(!!v.capWorn);
      current = { x: v.x, y: v.y };
    };
    const sparks = (kind, t, age) => {
      track.dataset.fx = age >= 0 && age < 1 ? kind : 'none';
      px('--impact-x', t.x); px('--impact-y', t.y);
      set('--impact-progress', clamp(age));
    };
    const sceneFrame = (i, elapsed, g) => {
      const v = base(g), t = phase.target;
      resetFx();
      v.medal = false;
      if (i === 1) {
        // Stay level: drive left along the bottom, then make one continuous turn.
        // The SVG is a side view, so never spin or pitch it into the air.
        const halfW = g.cw / 2, halfH = g.cw * 38 / 144;
        const contactX = clamp(t.r.left + t.r.width * .30, 4, g.w - g.cw + g.cw * 4 / 144);
        const cx = clamp(contactX - g.cw * 4 / 144, 0, g.w - g.cw);
        const cy = t.y - g.cw * 51 / 144;
        const end = { x: cx + halfW, y: cy + halfH };
        const laneY = g.h - halfH - 18;
        const startX = g.w + halfW + 12;
        const middleX = Math.max(end.x, clamp(Math.max(g.w * .50, end.x + Math.min(g.w * .10, 80)), halfW, g.w - halfW));
        const turn = { x: middleX, y: laneY };
        const gap = Math.max(0, turn.x - end.x);
        const c1 = { x: turn.x - gap * .42, y: laneY };
        const c2 = { x: end.x + gap * .22, y: end.y };
        const turnAt = 1150, hit = 1950;
        const placeCar = (x, y) => {
          v.carX = x - halfW; v.carY = y - halfH;
          v.carRot = 0;
        };
        v.carOpacity = 1; v.opacity = 0; v.skid = 0;
        if (elapsed < turnAt) {
          // Enter horizontally from the lower-right edge, already on the ground.
          const u = clamp(elapsed / turnAt);
          placeCar(mix(startX, turn.x, u), laneY);
          v.wheel = -1080 * u;
        } else if (elapsed < hit) {
          // A single smooth corner, starting at exactly the last driving position.
          const u = clamp((elapsed - turnAt) / (hit - turnAt)), q = 1 - u;
          const x = q*q*q*turn.x + 3*q*q*u*c1.x + 3*q*u*u*c2.x + u*u*u*end.x;
          const y = q*q*q*turn.y + 3*q*q*u*c1.y + 3*q*u*u*c2.y + u*u*u*end.y;
          placeCar(x, y);
          // Subtle side-view foreshortening suggests steering, without tilting the wheels.
          v.carSqueeze = 1 - .13 * Math.sin(Math.PI * u);
          v.steer = part(u, 0, .20) * (1 - .22 * part(u, .82, 1));
          v.wheel = -1080 - 700 * u;
        } else {
          const recoil = Math.sin(Math.PI * part(elapsed, hit, 2180)) * 8;
          v.carX = cx + recoil; v.carY = cy;
          v.carRot = 0; v.wheel = -1780;
          // Keep the front tire turned through impact, then straighten at rest.
          v.steer = .78 * (1 - part(elapsed, hit + 70, 2180));
          impact(i); sparks('crash', { x: cx + g.cw * 4 / 144, y: t.y }, (elapsed - hit) / 620);
          v.door = part(elapsed, 2200, 2500) * (1 - part(elapsed, 3260, 3510));
          if (elapsed >= 2200) {
            exitPose(v, g, cx, cy, part(elapsed, 2500, 3260));
            v.opacity = part(elapsed, 2200, 2370);
          }
          if (elapsed > 3260) {
            const from = { x: v.x, y: v.y };
            const center = {x:clamp(g.w*.50-g.size*.5,0,g.w-g.size), y:g.park.y};
            const depart = part(elapsed,3530,4190);
            v.carOpacity = 1-depart; v.carX = cx-g.cw*depart; v.carY=cy; v.wheel-=500*depart;
            if(elapsed<3940) travel(v,from,center,(elapsed-3260)/680);
            else if(elapsed<4780) {
              v.x=center.x; v.y=center.y; v.direction=-1; v.prop='holo';
              v.angles=[...neutral]; v.angles[5]=mix(neutral[5],-75,part(elapsed,3940,4120));
              holoFrame(v,g,(elapsed-4020)/760);
              if(elapsed>=4580 && sections[1].dataset.sceneStage==='playing') setStage(1,'revealing');
            } else {
              if(sections[1].dataset.sceneStage==='playing') setStage(1,'revealing');
              travel(v,center,g.park,(elapsed-4780)/680);
            }
          }
        }
      } else if (i === 3) {
        const stairs=stairGeometry(g);
        if(stairs&&elapsed<650){
          const target=stairPosition(g,stairs,0,-1);
          travel(v,phase.from||g.park,target,clamp(elapsed/650));
          v.scale=mix(1,stairs.scale,part(elapsed,0,650));
        } else if(stairs&&elapsed<2100){
          stairClimb(v,g,stairs,clamp((elapsed-650)/1450));
        } else {
          if(sections[3].dataset.sceneStage==='playing')setStage(3,'revealing');
          if(stairs&&elapsed<2510){
            educationDrop(v,g,stairs,(elapsed-2100)/410);
          } else {
            educationRest(v,g);
            const grab=clamp((elapsed-2510)/620);
            if(!educationCapTaken){
              v.capGrab=grab;
              v.angles[5]=grab<.55?mix(9,-58,part(grab,0,.55)):mix(-58,-145,part(grab,.55,1));
            }
          }
        }
      } else if (i === 4) {
        // Page 5: a gold medal lands on the hero, followed by a simple celebration.
        const at={x:clamp(g.w*.50-g.size*.5,0,g.w-g.size), y:clamp(Math.max(t.y+g.size*.90,g.h*.52),g.nav+g.size*.75,g.h-g.size-12)};
        if(elapsed<720) travel(v,phase.from||g.park,at,elapsed/720);
        else {
          v.x=at.x;v.y=at.y;v.direction=-1;v.angles=[...neutral];
          if(elapsed>=900 && elapsed<1640) flyMedal(t,v,g,(elapsed-900)/740);
          if(elapsed>=1640) {
            v.medal=true;impact(i);victoryFrame(v,g,elapsed);
            // Brief raised arm, then relax before moving to the corner.
            const cheer=part(elapsed,1640,1900)*(1-part(elapsed,2060,2340));
            v.angles[5]=mix(neutral[5],-95,cheer);
            if(elapsed>=2480 && sections[4].dataset.sceneStage==='playing') setStage(4,'revealing');
            const chair=chairGeometry(g);
            if(elapsed>=2340) {
              if(!chair) travel(v,at,g.park,(elapsed-2340)/650);
              else if(elapsed<4100) chairWalk(v,g,chair,at,clamp((elapsed-2340)/1760));
              else if(elapsed<4350) chairPose(v,g,chair,0,elapsed<4210?-1:1);
              else chairPose(v,g,chair,part(elapsed,4350,4950));
            }
          }
        }
      } else {
        // Hand props are attached to the existing articulated SVG arm.
        const action = i === 2 ? { x: 7, y: 17 } : i === 3 ? { x: 9, y: 15 } : { x: 34, y: 26 };
        let at = i === 4
          ? { x: clamp(t.x + g.size * .32, 0, g.w - g.size), y: clamp(t.y + g.size * .10, g.nav + 1, g.h - g.size) }
          : { x: clamp(t.x - g.size * action.x / 64, 0, g.w - g.size), y: clamp(t.y - g.size * action.y / 64, g.nav + 1, g.h - g.size) };
        if (i === 2) {
          const point=rotatePoint(hammerPoint(hammerHit,29),{x:28,y:34},12);
          // The hammer head, not the hero's origin, lands on the actual title.
          at={x:t.x-(64-point.x)*g.size/64,y:t.y-point.y*g.size/64};
        }
        if (elapsed < 720) travel(v, phase.from || g.park, at, elapsed / 720);
        else { v.x = at.x; v.y = at.y; v.direction = -1; }
        if (i === 2) {
          const planted=[-19,19,12,12,0,0,0];
          const raised=[-23,23,22,20,0,0,-10];
          const slammed=[-32,26,55,43,0,0,12];
          const recover=[-12,12,8,8,0,0,0];
          if(elapsed>=720) {
            v.prop='hammer'; v.hammer=hammerReady;
            if(elapsed<1300) {
              const k=part(elapsed,720,1300); v.angles=blend(planted,raised,k); v.hammer=mixHammer(hammerReady,hammerUp,k);
            } else if(elapsed<1580) {
              const k=clamp((elapsed-1300)/280)**2; v.angles=blend(raised,slammed,k); v.hammer=mixHammer(hammerUp,hammerHit,k);
            } else if(elapsed<2150) {
              const k=part(elapsed,1730,2150); v.angles=blend(slammed,recover,k); v.hammer=mixHammer(hammerHit,hammerRest,k);
            } else {
              travel(v,at,g.park,(elapsed-2150)/800); v.hammer=hammerRest;
            }
          }
          if(elapsed>=1580) {
            impact(i); sparks('hammer',t,(elapsed-1580)/740);
          }
          if(elapsed>=1910 && sections[2].dataset.sceneStage==='playing') setStage(2,'revealing');
        }
      }
      draw(v, g);
    };
    const startScroll = (next, now) => {
      if (next >= 1 && next <= 4) { setStage(next, 'pending'); clearEffect(next); }
      phase = { kind: 'scroll', next, start: now, y: window.scrollY, from: current };
      lock(true); schedule();
    };
    const finish = () => {
      phase = null; lock(false); resetFx();
      if(active===3&&!educationCapTaken)resetEducationCap();
      if (active === 0 || active === 5 || useNativeScroll()) hide();
      else { const g=geometry(), v=base(g); if(active===2){v.prop='hammer';v.hammer=hammerRest;} if(active===3) educationRest(v,g); if(active===4) seatedRest(v,g); draw(v,g); }
      if (queued !== null) { const n = queued; queued = null; go(n); }
    };
    const go = next => {
      next = clamp(next, 0, 5);
      if (phase || next === active) return;
      clearTimeout(settleTimer);
      if (useNativeScroll()) { active = next; scroll(topOf(next)); setStage(next, 'ready'); hide(); return; }
      if(active===4 && chairGeometry(geometry())) {
        phase={kind:'leave-workstation',next,start:performance.now(),pin:window.scrollY};
        lock(true); schedule();
      } else startScroll(next, performance.now());
    };
    function frame(now) {
      raf = 0;
      if (disposed || reduced.matches) return;
      const g = geometry();
      if (compact.matches) {
        if (phase?.kind !== 'mobile-scene') return;
        // The touch version plays the same artwork without trapping the scroll or hiding cards.
        phase.target = titleTarget(active, g);
        const elapsed = (now - phase.start) * MOBILE_SCENE_SPEED;
        if (elapsed >= lengths[active]) {
          phase = null; resetFx();
          if(active===3&&educationCapTaken){const v=base(g);educationRest(v,g);draw(v,g);}else hide();
          return;
        }
        sceneFrame(active, elapsed, g);
        schedule(); return;
      }
      if (!phase) { if (active > 0 && active < 5) {const v=base(g);if(active===2){v.prop='hammer';v.hammer=hammerRest;}if(active===3)educationRest(v,g);if(active===4)seatedRest(v,g);draw(v,g);} else hide(); return; }
      const elapsed = (now - phase.start) * SCENE_SPEED;
      if (phase.kind === 'leave-workstation') {
        const chair=chairGeometry(g), next=phase.next;
        if(!chair || elapsed>=1450) { startScroll(next,now); return; }
        const v=base(g);
        if(elapsed<550) chairPose(v,g,chair,1-part(elapsed,0,550));
        else chairWalk(v,g,chair,null,clamp((elapsed-550)/900),true);
        draw(v,g);
      } else if (phase.kind === 'scroll') {
        const q = clamp((now - phase.start) / 280); scroll(mix(phase.y, topOf(phase.next), ease(q)));
        if (active > 0 && active < 5 && phase.next > 0 && phase.next < 5) {
          const v = base(g); travel(v, phase.from || g.park, {x: g.park.x - 35 * Math.sin(q * Math.PI), y: g.park.y}, q); v.capWorn=active===3&&educationCapTaken; draw(v, g);
        } else hide();
        if (q >= 1) {
          active = phase.next; scroll(topOf(active));
          if (active === 0 || active === 5) { finish(); return; }
          setStage(active, 'playing');
          phase = {kind: 'scene', start: now, from: current || g.park, target: titleTarget(active, g), pin: window.scrollY};
        }
      } else if (phase.kind === 'scene') {
        sceneFrame(active, elapsed, g);
        if (elapsed >= lengths[active]) { setStage(active, 'ready'); finish(); return; }
      }
      schedule();
    }
    const move = (dir, amount = Infinity) => {
      if (phase) return true;
      const y = window.scrollY, edge = dir > 0 ? bottomOf(active) : topOf(active);
      const distance = (edge - y) * dir;
      if (distance > 3) {
        // Allow natural scrolling within tall mobile sections; stop at the page edge.
        if (amount < distance) return false;
        scroll(edge); return true;
      }
      if ((dir > 0 && active === 5) || (dir < 0 && active === 0)) return false;
      go(active + dir); return true;
    };
    const modal = () => !!document.querySelector('.project-modal');
    const wheel = e => {
      if (useNativeScroll() || modal() || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.target.closest?.('.dt-output-body')) return;
      if (phase) { e.preventDefault(); return; }
      const n = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1);
      if (Math.abs(n) < 2) return;
      if (performance.now() - lastWheel < 170) { e.preventDefault(); return; }
      if (move(Math.sign(n), Math.abs(n))) { e.preventDefault(); lastWheel = performance.now(); }
    };
    const touchStart = e => { if (e.touches.length === 1) gesture = {x: e.touches[0].clientX, y: e.touches[0].clientY, edge: false, dir: 0}; };
    const touchMove = e => {
      if (useNativeScroll() || modal() || e.touches.length !== 1 || !gesture) return;
      if (phase) { if(e.cancelable) e.preventDefault(); return; }
      const d = gesture.y - e.touches[0].clientY, x = gesture.x - e.touches[0].clientX;
      if (Math.abs(d) < 9 || Math.abs(d) < Math.abs(x)) return;
      const dir = Math.sign(d), edge = dir > 0 ? bottomOf(active) : topOf(active);
      if ((edge - window.scrollY) * dir <= 3 && !(dir > 0 && active === 5) && !(dir < 0 && active === 0)) {
        gesture.edge = true; gesture.dir = dir; if (e.cancelable) e.preventDefault();
      }
    };
    const touchEnd = e => { if (gesture?.edge && !phase && !useNativeScroll() && !modal() && Math.abs(gesture.y - (e.changedTouches[0]?.clientY ?? gesture.y)) > 28) go(active + gesture.dir); gesture = null; };
    const keys = e => {
      if (useNativeScroll() || modal() || e.altKey || e.ctrlKey || e.metaKey || e.target.closest?.('input,textarea,select,button,a,[contenteditable]')) return;
      const dirs = {ArrowDown:1, PageDown:1, ArrowUp:-1, PageUp:-1, ' ':e.shiftKey?-1:1};
      if (e.key === 'Escape' && phase?.kind === 'scene') { setStage(active, 'ready'); finish(); return; }
      if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); if(!phase) go(e.key === 'Home' ? 0 : 5); return; }
      if (dirs[e.key] && (phase || move(dirs[e.key], e.key.startsWith('Arrow') ? 40 : innerHeight * .8))) e.preventDefault();
    };
    const click = e => {
      if (useNativeScroll() || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest?.('a[href^="#"]');
      const next = link ? ids.indexOf(link.getAttribute('href').slice(1)) : -1;
      if (next < 0) return;
      e.preventDefault();
      if (phase) {
        for (let i = 1; i <= 4; i++) setStage(i, 'ready');
        phase = null; queued = null; lock(false); resetFx(); hide();
        if(active===3&&!educationCapTaken)resetEducationCap();
        if (next !== active) startScroll(next, performance.now());
        else scroll(topOf(active));
      } else go(next);
    };
    const playMobileScene = () => {
      if (disposed || reduced.matches || !compact.matches || modal()) return;
      const nav = navHeight(), y = nav + (innerHeight - nav) * .48;
      const next = sections.findIndex(section => {
        const r = section.getBoundingClientRect();
        return r.top <= y && r.bottom > y;
      });
      if (next < 0 || next === 0 || next === 5) {
        active = Math.max(0, next); mobilePlayed = -1; phase = null; resetFx(); hide(); return;
      }
      if (next !== active) { active = next; mobilePlayed = -1; }
      const anchor = next === 3 ? sections[3].querySelector('.education-staircase') :
        next === 4 ? sections[4].querySelector('.achievement-workstation') : titles[next];
      const r = anchor?.getBoundingClientRect();
      if (!r || r.top >= innerHeight - 20 || r.bottom <= nav || mobilePlayed === next) return;
      mobilePlayed = next;
      if(next===3)resetEducationCap();
      const g = geometry();
      clearEffect(next);
      phase = {kind:'mobile-scene', start:performance.now(), from:g.park, target:titleTarget(next,g), pin:window.scrollY};
      schedule();
    };
    const onScroll = () => {
      if (reduced.matches) return;
      if (compact.matches) {
        if (phase?.kind === 'mobile-scene' && Math.abs(window.scrollY - phase.pin) > 28) {
          phase = null; resetFx(); hide();
          if(active===3)resetEducationCap();
        } else if(active===3&&educationCapTaken) {hide();resetEducationCap();}
        clearTimeout(settleTimer);
        settleTimer = setTimeout(playMobileScene, 110);
        return;
      }
      if (phase) {
        if (phase.kind !== 'scroll' && Math.abs(window.scrollY - phase.pin) > 2) scroll(phase.pin);
        return;
      }
      if(active===3||active===4) schedule();
      clearTimeout(settleTimer);
      settleTimer = setTimeout(() => { const p = pageAt(); if (p !== active) go(p); }, 110);
    };
    const onResize = () => {
      if (compact.matches) {
        phase = null; resetFx(); hide(); mobilePlayed = -1;
        if(active===3)resetEducationCap();
        clearTimeout(settleTimer); settleTimer = setTimeout(playMobileScene, 110); return;
      }
      if (phase?.kind === 'scene') { scroll(topOf(active)); phase.pin = window.scrollY; phase.target = titleTarget(active, geometry()); phase.holoTargets = null; }
      schedule();
    };
    const configure = () => {
      phase = null; queued = null; lock(false); clearTimeout(settleTimer); cancelAnimationFrame(raf); raf = 0;
      resetEducationCap();
      root.classList.toggle('journey-scroll-controlled', !useNativeScroll());
      root.classList.toggle('portfolio-cinematic', !useNativeScroll());
      active = pageAt();
      for (let i=1; i<=4; i++) { setStage(i, 'ready'); clearEffect(i); }
      if (useNativeScroll()) { hide(); mobilePlayed = -1; if (!reduced.matches) settleTimer = setTimeout(playMobileScene, 110); return; }
      if (active > 0 && active < 5) { setStage(active, 'pending'); startScroll(active, performance.now()); }
      else hide();
    };
    configure();
    window.addEventListener('wheel', wheel, {passive:false});
    window.addEventListener('touchstart', touchStart, {passive:true});
    window.addEventListener('touchmove', touchMove, {passive:false});
    window.addEventListener('touchend', touchEnd, {passive:true});
    window.addEventListener('touchcancel', touchEnd, {passive:true});
    window.addEventListener('keydown', keys); document.addEventListener('click', click);
    window.addEventListener('scroll', onScroll, {passive:true}); window.addEventListener('resize', onResize);
    reduced.addEventListener('change', configure);
    compact.addEventListener('change', configure);
    return () => {
      disposed = true; clearTimeout(settleTimer); cancelAnimationFrame(raf); lock(false);
      root.classList.remove('journey-scroll-controlled', 'portfolio-cinematic');
      for(let i=1; i<=4; i++) { setStage(i,'ready'); clearEffect(i); }
      window.removeEventListener('wheel', wheel); window.removeEventListener('touchstart', touchStart);
      window.removeEventListener('touchmove', touchMove); window.removeEventListener('touchend', touchEnd); window.removeEventListener('touchcancel', touchEnd);
      window.removeEventListener('keydown', keys); document.removeEventListener('click', click);
      window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onResize); reduced.removeEventListener('change', configure); compact.removeEventListener('change', configure);
    };
  }, []);
  return (
    <div className="scroll-runner-track" ref={trackRef} data-active="false" aria-hidden="true">
      <RunnerCar />
      <div className="scroll-runner" ref={runnerRef} data-running="false">
        <svg viewBox="0 0 64 64" className="runner-figure" fill="none"
          xmlns="http://www.w3.org/2000/svg">
          <HeroPalette prefix="runner" />
          <g className="runner-speed" stroke="currentColor" strokeLinecap="round" strokeWidth=".7">
            <path d="M3 23h12M7 30h8M2 37h10" />
          </g>
          <ellipse className="hero-ground-shadow" cx="30" cy="60" rx="16" ry="2" fill="currentColor" opacity=".13" />
          <g className="runner-bob" strokeLinecap="round" strokeLinejoin="round">
            {/* Pleated, wide straight-leg formal trousers, articulated at hips and knees. */}
            <g className="runner-leg runner-back">
              <path d="M23.3 34.4Q27.1 33.8 32.4 34.5L32 45.8Q27.9 46.6 23.4 45.9Z" fill="#131418"/>
              <path d="M26.2 35.7L25.5 45.7" stroke="#292a2d" strokeWidth=".4"/>
              <g className="runner-shin runner-back">
                <path d="M23.4 44.3Q28 43.9 32 44.5L33 54.9Q28.2 55.7 23 54.8Z" fill="#131418"/>
                <path d="M26.4 45.8L26.1 54.3" stroke="#292a2e" strokeWidth=".38"/>
                <path d="M23.8 54.9Q27.6 54.6 31.8 54.9L34.1 55.7Q37.1 56.3 37 57.3Q35.4 58.5 30.5 58.2L23.8 58Z" fill="#08090b" stroke="#34373a" strokeWidth=".3"/>
                <path d="M24 57.8Q30.5 58.8 36.2 57.4M31.3 55.6Q33.8 55.9 35 56.5" stroke="#45484d" strokeWidth=".42"/>
              </g>
            </g>
            <g className="runner-leg runner-front">
              <path d="M23 34.6Q28.1 33.8 33 34.5L33 45.9Q28.1 46.9 23.5 45.9Z" fill="url(#runner-pants)"/>
              <path d="M28.5 35.5Q29.5 39.9 28.9 45.5M24.5 35.6L25.4 38.7" stroke="#3f4043" strokeWidth=".42"/>
              <g className="runner-shin runner-front">
                <path d="M23.5 44.4Q28.1 44 33 44.5L34 55Q28.9 55.8 22.9 55Z" fill="url(#runner-pants)"/>
                <path d="M28.9 45.1L29 54.5" stroke="#424346" strokeWidth=".42"/>
                <path d="M24 55Q28.2 54.6 32.9 55L35.4 55.7Q38.4 56.5 38.2 57.5Q36.8 58.7 31.6 58.5L23.8 58.2Z" fill="#090a0b" stroke="#424448" strokeWidth=".32"/>
                <path d="M24 58Q31 59 37.6 57.8M32.4 55.6Q35 56 36.4 56.7" stroke="#55565a" strokeWidth=".44"/>
              </g>
            </g>
            <g className="hero-meditation-legs">
              <path d="M28 35Q12 34 10 42Q10 48 31 48L45 45Q51 42 46 38Q39 34 28 35Z" fill="#121316" stroke="#303136" strokeWidth=".85"/>
              <path d="M25 35Q42 35 46 41L22 49Q16 51 14 47L36 39" fill="#1a1b1e" stroke="#303136" strokeWidth=".8"/>
              <path d="M10 41Q14 36 20 39L41 46L37 50L13 47Q9 46 10 41Z" fill="#141518" stroke="#303136" strokeWidth=".8"/>
              <path d="M36 46L43 44Q47 45 47 48L39 51L34 49Z M15 45L22 47L19 51L10 50Q7 47 10 46Z" fill="#101114" stroke="#b3aeaa" strokeWidth=".8"/>
            </g>
            <g className="runner-torso">
              {/* Tucked white formal shirt with open collar and fine fabric folds. */}
              <path d="M27.3 12.9Q29.6 15.1 32.8 14.3L33.5 17.1L34.1 18.4L30.2 22.5L25.8 18.5Q27.3 16.3 27.3 12.9Z" fill="url(#runner-neck)"/>
              <path d="M27.8 14.5Q29.8 16.5 32.7 15.5L31.8 17L29.3 16.8Z" fill="#a9735e" opacity=".48"/>
              <path d="M25.6 16Q22.2 16.4 19.9 18.5Q18.3 20.2 18.9 23.6L22.6 33.8Q28.8 35 35.4 33.8L38.4 24Q39.5 19.9 36.9 18.3L33.5 16L30.2 22.5Z" fill="url(#runner-shirt)" stroke="#bdbab5" strokeWidth=".22" />
              <path d="M20 19Q22.9 21.4 23.5 25.8L24.8 33.8L22.6 33.5L19.2 23.7Z" fill="#d8d5cf" />
              <path d="M36.4 19.3L38.4 22.9L35.3 33.7L33.5 33.8L35.5 26.1Z" fill="#ddd9d2" />
              <path d="M25.6 16L30.2 22.5L25.1 20.5L23.4 18.1Z M33.5 16L30.2 22.5L35.2 20.3L35.9 18.1Z" fill="#f3efea" stroke="#c7c3bd" strokeWidth=".28" />
              <path d="M30.2 22.3L30.5 33.8M23.9 21.3Q25.6 25.3 25.4 32.8M27.1 24.4Q26.6 29.6 27.8 33.6M33.9 23.8Q32.6 29.1 33.6 32.4M23.9 32.4L26.4 33.6M34.7 31.9L32.7 33.7" stroke="#9e9892" strokeWidth=".22" opacity=".65" />
              {[25.2,28.4,31.6].map(y=><circle key={y} cx="30.7" cy={y} r=".28" fill="#a8a49d"/>)}
              <path d="M22.6 33.8Q29 34.4 35.4 33.8L35.6 35.6Q29 36.2 22.4 35.6Z" fill="#111214" />
              <rect x="29.1" y="34.1" width="2.7" height="1.35" rx=".18" fill="#333438" stroke="#a29b8f" strokeWidth=".28" />
              {/* Far arm: shoulder, sleeve, forearm and hand stay connected as one rig.
                  Painted over the shirt so the hand cannot disappear behind the torso. */}
              <g className="runner-arm runner-back">
                <path d="M21.8 20.1L15.6 28.5L11.9 35.1" stroke="#a66f57" strokeWidth="4.1" fill="none"/>
                <path d="M21.8 20.1L15.6 28.5L11.9 35.1" stroke="#dfaa87" strokeWidth="3.45" fill="none"/>
                <path d="M14.8 30.4L12.2 34.8" stroke="#efbc98" strokeWidth=".6" fill="none"/>
                <path d="M13.4 33.8Q12 33.1 10.8 34.1L9.5 35.6Q8.8 36.7 9.6 37.4Q10.2 38.4 11.2 37.9L12.5 37Q14.1 36.2 13.4 33.8Z" fill="url(#runner-skin)" stroke="#a66f57" strokeWidth=".22"/>
                <path d="M10.3 36.5L11.5 35.4M10.9 37.2L12.1 36.1" stroke="#a66f57" strokeWidth=".18"/>
                <path d="M20.2 17.9Q22.6 16.9 24 19.2Q24.7 21.4 23 23.2L18.1 29.7Q15.6 30.3 13.3 27.9L17.8 21Q18.6 18.8 20.2 17.9Z" fill="url(#runner-shirt)" stroke="#bdbab5" strokeWidth=".28"/>
                <path d="M13.5 27.6Q15.5 29.5 18.1 29.5" stroke="#faf6f0" strokeWidth=".9" fill="none"/>
                <path d="M19.8 20.1L17.4 24.5" stroke="#c0bbb5" strokeWidth=".38"/>
              </g>
              {/* Front formal sleeve and hand. */}
              <g className="runner-arm runner-front">
                <path d="M34.4 21.1L40.7 28.2L46.3 35.1" stroke="#a66f57" strokeWidth="4" fill="none"/>
                <path d="M34.4 21.1L40.7 28.2L46.3 35.1" stroke="#edb68f" strokeWidth="3.5" fill="none"/>
                <path d="M42 29.6L46 34.8" stroke="#f6c8a5" strokeWidth=".65" fill="none"/>
                <path d="M45 34Q46 33.7 47 34.5L48.4 35.8Q49 36.5 48.4 37.1L48.1 37.8Q47.6 38.5 46.5 38L45 36.5Q44.2 35.2 45 34Z" fill="url(#runner-skin)" stroke="#a66f57" strokeWidth=".2"/>
                <path d="M46.9 35.5L48 36.6M46.4 36.3L47.5 37.4" stroke="#a66f57" strokeWidth=".19"/>
                <path d="M32.1 19.2Q34 17.8 36 19.3Q37.1 20.3 38 21.8L42.9 26.7Q42.6 29 39 30L33 23.9Q31.6 21.9 32.1 19.2Z" fill="url(#runner-shirt)" stroke="#bdbab5" strokeWidth=".28"/>
                <path d="M35.8 20.7Q36.2 22.4 38.4 24.1" stroke="#c0bbb5" strokeWidth=".4" fill="none"/>
                <path d="M38.6 29.8L42.8 26.7" stroke="#f8f3ed" strokeWidth=".9"/>
                <g className="hero-holo-device">
                  <rect x="43.5" y="32.5" width="9" height="6" rx="1.2" fill="#29262b" stroke="#ef525b" strokeWidth=".8" />
                  <path d="M45 34h6m-4 2h3" stroke="#ff7c85" strokeWidth=".65" />
                </g>
                <g className="hero-torch">
                  <path d="M46 38L57 27" stroke="#101114" strokeWidth="4.5" />
                  <path d="M46 38L57 27" stroke="#ad7842" strokeWidth="2.9" />
                  <path d="M54 27L59 29L63 23L58 20Z" fill="#49464a" stroke="#c3b09b" strokeWidth=".6" />
                  <g className="torch-flame">
                    <path d="M59 25Q52 21 58 15Q59 19 61 15Q63 11 63 8Q69 16 65 23Q63 26 59 25Z" fill="#ff5220" />
                    <path d="M60 24Q57 21 61 18L63 14Q66 20 62 24Z" fill="#ffdd55" />
                  </g>
                </g>
              </g>
              <g className="two-hand-hammer">
                <path className="hammer-back-arm" stroke="#b3aeaa" strokeWidth="6.5" pathLength="100" strokeDasharray="55 100" />
                <path className="hammer-back-arm" stroke="url(#runner-skin)" strokeWidth="3.8" />
                <path className="hammer-back-arm" stroke="url(#runner-shirt)" strokeWidth="5" pathLength="100" strokeDasharray="54 100" />
                <path className="hammer-front-arm" stroke="#b3aeaa" strokeWidth="7" pathLength="100" strokeDasharray="55 100" />
                <path className="hammer-front-arm" stroke="url(#runner-skin)" strokeWidth="3.8" />
                <path className="hammer-front-arm" stroke="url(#runner-shirt)" strokeWidth="5.5" pathLength="100" strokeDasharray="54 100" />
                <g className="hammer-shaft">
                  <path d="M0 10V-29" stroke="#111" strokeWidth="4.7" />
                  <path d="M0 10V-29" stroke="#b37a45" strokeWidth="2.8" />
                  <path d="M0 10V1" stroke="#444951" strokeWidth="3.5" />
                  <rect x="-10" y="-35" width="20" height="12" rx="1.5" fill="#747d88" stroke="#d7dce2" strokeWidth=".9" />
                  <path d="M-9 -33H9M-9 -25H9" stroke="#c2c9d0" strokeWidth="1.1" />
                  <path d="M-7 -35V-23M7 -35V-23" stroke="#343941" strokeWidth="1.5" />
                </g>
                <circle className="hammer-back-hand" r="2.25" fill="url(#runner-skin)" stroke="#a66f57" strokeWidth=".4" />
                <circle className="hammer-front-hand" r="2.5" fill="url(#runner-skin)" stroke="#a66f57" strokeWidth=".4" />
              </g>
              <g className="hero-meditation-arms" fill="none">
                <path d="M21.8 20.1L17 30L16 39.7M34.4 21.1L42 30L43 39.7" stroke="#a66f57" strokeWidth="4.1"/><path d="M21.8 20.1L17 30L16 39.7M34.4 21.1L42 30L43 39.7" stroke="#edb68f" strokeWidth="3.5"/>
                <path d="M21.8 20.1L17 30M34.4 21.1L42 30" stroke="#b3aeaa" strokeWidth="6.5"/>
                <path d="M21.8 20.1L17 30M34.4 21.1L42 30" stroke="url(#runner-shirt)" strokeWidth="5.1"/>
                <path d="M14.9 29L19.1 31M40 31L44.2 29" stroke="#eae6e2" strokeWidth=".8"/>
                <path d="M13 39.9Q14.4 38.8 16 39L19 39.6Q20 40.1 19.2 40.9L16 41.7Q13.2 41.7 13 39.9Z M40 39.6L43 39Q45 39 46.3 40.2Q46.4 41.6 43.5 41.7L40.2 40.9Q39.5 40.3 40 39.6Z" fill="url(#runner-skin)" stroke="#a66f57" strokeWidth=".22"/><path d="M14.8 40.5L17.8 40.2M41.5 40.2L44.5 40.5" stroke="#b77c60" strokeWidth=".24"/>
              </g>
              <g className="hero-worn-medals">
                <path d="M25 16L30 27L35 16" stroke="#b92c37" strokeWidth="1.7" />
                <circle cx="30" cy="27" r="2.65" fill="#e7aa36" stroke="#fff0ba" strokeWidth=".6" />
                <circle cx="30" cy="27" r="1.6" fill="#ffd76f" stroke="#ac762d" strokeWidth=".3" />
              </g>
              <HeroHead idPrefix="runner-hero" />
              <g className="hero-graduation-cap" pointerEvents="none">
                <path d="M23 1L24 6Q30 9 36 6L37 1Z" fill="#222229" stroke="#62616a" strokeWidth=".5"/>
                <path d="M17 0L30 -6L43 0L30 6L17 1Z" fill="#1e1e25" stroke="#79717b" strokeWidth=".5"/>
                <path d="M17 0L30 -7L43 0L30 5Z" fill="#3a3943" stroke="#8b7680" strokeWidth=".5"/>
                <path d="M30 -1L41 0V10" stroke="#d9475d" strokeWidth=".65"/>
                <path d="M41 9V12" stroke="#b9213a" strokeWidth="1.5" strokeLinecap="round"/>
              </g>
            </g>
          </g>
        </svg>
      </div>
      <div className="scene-flying-medal medal-0">
        <svg viewBox="0 0 40 48" aria-hidden="true">
          <path d="M6 3L16 3L25 25L18 28Z" fill="#b92c37" stroke="#f5f5f5" strokeWidth=".65" />
          <path d="M24 3H34L22 28L16 25Z" fill="#d94b55" stroke="#f5f5f5" strokeWidth=".65" />
          <circle cx="20" cy="32" r="13" fill="#e7aa36" stroke="#ffedb2" strokeWidth="1.5" />
          <circle cx="20" cy="32" r="9.5" fill="#ffd76f" stroke="#8d5729" strokeWidth=".7" />
          <path d="M20 25L22.2 29.5L27 30.3L23.5 33.7L24.4 38.5L20 36.2L15.6 38.5L16.5 33.7L13 30.3L17.8 29.5Z" fill="#fff1bc" />
        </svg>
      </div>
      <svg className="scene-victory" aria-hidden="true">
        {Array.from({length:30},(_,j)=><g key={j} className="victory-particle">
          {j%3===0?<path d="M0 -5L1.2 -1.2L5 0L1.2 1.2L0 5L-1.2 1.2L-5 0L-1.2 -1.2Z" fill="#fff2bf"/>:<rect x="-1.5" y="-3" width="3" height="6" rx=".6" fill={j%2?'#efb744':'#ffdd83'}/>}
        </g>)}
      </svg>
      <svg className="scene-hologram" aria-hidden="true">
        <g className="holo-hub">
          <circle r="23" fill="#270c12" fillOpacity=".8" stroke="#e83b48" strokeDasharray="5 4" />
          <circle r="17" fill="none" stroke="#fa6973" strokeWidth=".8" />
          <path d="M-8 -5L-13 0L-8 5M8 -5L13 0L8 5M3 -10L-3 10" stroke="#ff7780" strokeWidth="1.5" fill="none" />
        </g>
        {['Languages','Frontend','Backend','Databases & Tools','AI','Coursework'].map((label,j)=>(
          <g className="holo-node" key={label}>
            <path stroke="#ee4050" strokeWidth="1.1" strokeDasharray="4 4" fill="none" />
            <g><rect x="-57" y="-15" width="114" height="30" rx="5" fill="#201014" stroke="#f4515e" />
              <text y="4" textAnchor="middle" fill="#ffe1e3" fontSize="10" fontFamily="system-ui">{label}</text>
            </g>
          </g>
        ))}
      </svg>
      <div className="scene-impact-fx">
        <svg viewBox="-65 -65 130 130" aria-hidden="true">
          <circle className="impact-ring" r="19" fill="none" stroke="#fff3bb" strokeWidth="1.7" />
          {Array.from({ length: 12 }, (_, i) => (
            <g key={i} transform={`rotate(${i * 30})`}>
              <path className="impact-ray" d="M0 -19L-1.8 -32L0 -51L2 -32Z" fill={i % 3 === 0 ? '#fff5d7' : '#ffb84f'} />
              <rect className="impact-chip" x="-2" y={-36 - (i % 3) * 7} width="4" height="4" rx=".5" fill={i % 2 ? '#ffcf80' : '#fff'} transform={`rotate(${i * 17})`} />
            </g>
          ))}
        </svg>
      </div>

    </div>
  );
}

/* Skill constellation: a single responsive map powered by the original skills array. */
function getConstellationLayout(width, availableHeight, active) {
  const w = Math.max(240, width);
  const compact = w < 680;
  const count = active === null ? 0 : skills[active].items.length;
  const nodes = [], leaves = [];
  if (compact) {
    const rowGap = 112, startY = 65;
    const selectedRow = active === null ? -1 : Math.floor(active / 2);
    const columns = w < 300 ? 1 : 2;
    const leafWidth = Math.min(180, (w - 28 - (columns - 1) * 10) / columns);
    const leafRows = Math.ceil(count / columns);
    // Open under upper nodes, and above the final row, where the free space is.
    const before = selectedRow === 2;
    const insertion = leafRows ? leafRows * 74 + 25 : 0;
    const insertAt = before ? selectedRow : selectedRow + 1;
    for (let i = 0; i < skills.length; i++) {
      const row = Math.floor(i / 2);
      nodes.push({ x: w * (i % 2 ? .75 : .25), y: startY + row * rowGap + (row >= insertAt && selectedRow >= 0 ? insertion : 0) });
    }
    for (let i = 0; i < count; i++) {
      const row = Math.floor(i / columns), col = i % columns;
      const inRow = Math.min(columns, count - row * columns);
      const y = before ? startY + selectedRow * rowGap + row * 74 - 10 :
        startY + selectedRow * rowGap + 72 + row * 74;
      leaves.push({ x: w * (inRow === 1 ? .5 : col === 0 ? .25 : .75), y, width: leafWidth });
    }
    return { width:w, height: 350 + insertion, nodes, leaves, compact };
  }
  // Reserve the real header, toolbar, navbar and bottom padding before sizing
  // the map. A collapsed map needs less space than an expanded branch.
  const h = Math.max(count ? 410 : 320, Math.min(count ? 450 : 410, availableHeight));
  const columns = [.17, .5, .83];
  for (let i = 0; i < skills.length; i++) {
    const top = i < 3, middle = i % 3 === 1;
    nodes.push({ x:w * columns[i % 3], y:top ? (middle ? 74 : 85) : (middle ? h - 72 : h - 82) });
  }
  if (count) {
    // Keep every leaf in the clear space between the two category rows.
    const rows = count > 4 ? 2 : 1;
    const columnsPerRow = Math.ceil(count / rows);
    const leafWidth = Math.min(174, (w - 32 - (columnsPerRow - 1) * 14) / columnsPerRow);
    const source = nodes[active], descending = active < 3;
    for (let i = 0; i < count; i++) {
      const row = Math.floor(i / columnsPerRow), col = i % columnsPerRow;
      const inRow = Math.min(columnsPerRow, count - row * columnsPerRow);
      const span = inRow * leafWidth + (inRow - 1) * 14;
      const left = Math.max(16, Math.min(w - span - 16, source.x - span / 2));
      const y = rows === 1 ? h * .5 : descending ? h * (.40 + row * .20) : h * (.60 - row * .20);
      leaves.push({ x:left + leafWidth / 2 + col * (leafWidth + 14), y, width:leafWidth });
    }
  }
  return { width:w, height:h, nodes, leaves, compact };
}

function SkillsExplorer() {
  const [active, setActive] = useState(null);
  const mapRef = useRef(null);
  const [size, setSize] = useState({ width:0, height:0 });
  const total = skills.reduce((sum, skill) => sum + skill.items.length, 0);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const update = () => {
      const width = Math.round(map.clientWidth);
      const section = map.closest("#skills");
      const navHeight = document.querySelector(".navbar")?.offsetHeight || 0;
      const topInset = section ? map.getBoundingClientRect().top - section.getBoundingClientRect().top : 140;
      const bottomPadding = section ? parseFloat(getComputedStyle(section).paddingBottom) || 0 : 24;
      const height = Math.floor(window.innerHeight - navHeight - topInset - bottomPadding - 16);
      if (width > 0) setSize(old => old.width === width && old.height === height ? old : { width, height });
    };
    update();
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null;
    observer?.observe(map);
    const section = map.closest("#skills");
    const heading = section?.querySelector(".section-title");
    const toolbar = section?.querySelector(".skills-toolbar");
    if (heading) observer?.observe(heading);
    if (toolbar) observer?.observe(toolbar);
    window.addEventListener("resize", update);
    return () => { observer?.disconnect(); window.removeEventListener("resize", update); };
  }, []);

  const layout = getConstellationLayout(size.width || 960, size.height || 410, active);
  const { width, height, nodes, leaves } = layout;
  const source = active === null ? null : nodes[active];
  const edges = [[0,1],[1,2],[2,5],[5,4],[4,3],[3,0],[0,4],[1,4],[2,3]];
  const toggle = index => setActive(previous => previous === index ? null : index);

  return (
    <div className="skills-constellation">
      <Reveal className="skills-toolbar" delay={70}>
        <span className="skills-summary">{skills.length} categories <i /> {total} skills</span>
      </Reveal>
      <div ref={mapRef} className="constellation-canvas" data-open={active !== null} data-compact={layout.compact}
        aria-label="Interactive skill constellation"
        onClick={event => { if (event.target === event.currentTarget) setActive(null); }}
        onKeyDown={event => { if (event.key === "Escape") { event.stopPropagation(); setActive(null); } }}
        style={{ height: size.width ? height : 410 }}>
        {size.width > 0 && (
          <>
            <svg className="constellation-lines" viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
              {Array.from({ length: 70 }, (_, i) => (
                <circle key={i} cx={(i * 71.13 + 31) % width} cy={(i * 43.81 + 17) % height}
                  r={i % 9 === 0 ? 1.5 : .65} fill={i % 5 === 0 ? "#e32935" : "#b5a5ab"} opacity={i % 9 === 0 ? .65 : .3} />
              ))}
              {edges.map(([a,b],i) => (
                <path key={i} className="constellation-main-line"
                  d={`M${nodes[a].x} ${nodes[a].y}L${nodes[b].x} ${nodes[b].y}`}
                  opacity={active === null ? .65 : active === a || active === b ? .42 : .14}/>
              ))}
              {source && leaves.map((leaf,i) => {
                const bend = source.y + (leaf.y - source.y) * .53;
                return <path key={`${active}-${i}`} className="constellation-branch-line" pathLength="1"
                  style={{ "--branch-delay": `${i * 32}ms` }}
                  d={`M${source.x} ${source.y}C${source.x} ${bend} ${leaf.x} ${bend} ${leaf.x} ${leaf.y}`}/>;
              })}
            </svg>
            {nodes.map((point,index) => (
              <button key={skills[index].title} type="button"
                id={`constellation-trigger-${index}`}
                className={`constellation-node ${index >= 3 ? "is-lower" : ""} ${active === index ? "is-active" : active !== null ? "is-muted" : ""}`}
                aria-label={`${skills[index].title}, ${skills[index].items.length} technologies`}
                aria-expanded={active === index}
                aria-controls={active === index ? `constellation-branch-${index}` : undefined}
                onClick={() => toggle(index)} style={{ left:point.x, top:point.y }}>
                <span className="constellation-label">{skills[index].title}</span>
                <span className="constellation-count">{skills[index].items.length}</span>
                <span className="constellation-chevron" aria-hidden="true">
                  <svg viewBox="0 0 16 10" fill="none" focusable="false">
                    <path d="M2 2L8 8L14 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </button>
            ))}
            {active !== null && (
              <ul key={active} id={`constellation-branch-${active}`} className="constellation-branches"
                aria-labelledby={`constellation-trigger-${active}`}>
                {skills[active].items.map((item,index) => (
                  <li key={item.name} className="constellation-leaf"
                    style={{ left:leaves[index].x, top:leaves[index].y, width:leaves[index].width, "--branch-delay":`${index * 32}ms` }}>
                    <span className="constellation-leaf-icon" aria-hidden="true">{item.icon}</span>
                    <span className="constellation-leaf-label">{item.name}</span>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </div>
  );
}

const pages = [
  ["home", "Origin"], ["skills", "Stack"], ["projects", "Builds"],
  ["education", "Journey"], ["achievements", "Milestones"], ["contact", "Runtime"],
];

function useActivePage() {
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

  return active;
}

function PageNavigation({ active }) {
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

/* Page 6 only: the original particles remain behind this decorative scene. */
const CONTACT_SEATED_HERO = "data:image/webp;base64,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";

// Page 6 only: a quiet midnight mountain overlook.
// Page 5: compact hackathon workstation with a chair targeted by the hero sequence.

// A small projected 3D mortarboard mesh, with no external models or textures.
function getGraduationCapFaces(angle) {
  const yaw = angle, pitch = Math.PI / 6.2;
  const cs = Math.cos(yaw), sn = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
  const project = ([x,y,z]) => {
    const rx=x*cs+z*sn, rz=-x*sn+z*cs;
    return {x:180+rx,y:70-y*cp+rz*sp,depth:rz*cp+y*sp};
  };
  const square = y => [[-51,y,-51],[51,y,-51],[51,y,51],[-51,y,51]];
  const top = square(14), bottom=square(8);
  const faces=[];
  const add=(id,points,fill,stroke="#77717e")=>{
    const vertices=points.map(project);
    faces.push({id,points:vertices.map(v=>v.x.toFixed(2)+","+v.y.toFixed(2)).join(" "),fill,stroke,
      depth:vertices.reduce((sum,v)=>sum+v.depth,0)/vertices.length});
  };
  const n=16;
  for(let i=0;i<n;i++){
    const a=i*Math.PI*2/n,b=(i+1)*Math.PI*2/n;
    const pt=(r,y,t)=>[r*Math.cos(t),y,r*Math.sin(t)];
    const glow=.5+.5*Math.cos(a+yaw-.9);
    const tone=Math.round(28+26*glow);
    add("crown-"+i,[pt(30,-32,a),pt(30,-32,b),pt(28,8,b),pt(28,8,a)],
      "rgb("+tone+","+tone+","+(tone+6)+")","#34343d");
  }
  for(let i=0;i<4;i++) {
    const j=(i+1)%4;
    add("edge-"+i,[bottom[i],bottom[j],top[j],top[i]],i%2?"#202025":"#2e2e35","#77616b");
  }
  add("board",top,"url(#graduation-cap-metal)","#8b7a85");
  const tassel=[[0,15,0],[50,15,50],[52,9,52],[52,-23,52]].map(project);
  const tasselPath=tassel.map((v,i)=>(i?"L":"M")+v.x.toFixed(2)+" "+v.y.toFixed(2)).join(" ");
  return {faces:faces.sort((a,b)=>a.depth-b.depth),tasselPath,tip:tassel.at(-1)};
}

function GraduationCapDisplay({active}) {
  const reduceMotion = useReducedMotion();
  const [angle,setAngle] = useState(.58);
  useEffect(()=>{
    if(!active || reduceMotion) return;
    let frame=0, last=0;
    const start=performance.now();
    const animate=now=>{
      // A low-frequency mesh update keeps this isolated from the main scene.
      if(now-last>=40){setAngle(.58+(now-start)*.00028);last=now;}
      frame=requestAnimationFrame(animate);
    };
    frame=requestAnimationFrame(animate);
    return ()=>cancelAnimationFrame(frame);
  },[active,reduceMotion]);
  const {faces,tasselPath,tip}=getGraduationCapFaces(angle);
  return (
    <div className="graduation-hat" data-active={active} aria-hidden="true">
      <svg viewBox="72 -2 216 154" fill="none" focusable="false">
        <defs>
          <linearGradient id="graduation-cap-metal" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#65636d"/><stop offset=".4" stopColor="#34343d"/><stop offset="1" stopColor="#17171d"/>
          </linearGradient>
        </defs>
        <g className="graduation-cap-float">
          {faces.map(face=><polygon key={face.id} points={face.points} fill={face.fill} stroke={face.stroke} strokeWidth=".7" strokeLinejoin="round"/>)}
          <path d={tasselPath} stroke="#d9475d" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          <path d={"M"+tip.x+" "+tip.y+"v8"} stroke="#b9213a" strokeWidth="4" strokeLinecap="round"/>
          <circle cx="180" cy={70-15*Math.cos(Math.PI/6.2)} r="2.1" fill="#c34456"/>
        </g>
      </svg>
    </div>
  );
}

function EducationStaircase() {
  // Open-riser staircase with an outer handrail, distinct from the previous central-column spiral.
  const n=16, cx=124, rx=58, ry=18, rise=15.5, start=-2.18;
  const angle=i=>start+i*2.5*Math.PI/n;
  const pt=(a,r,y)=>[cx+rx*r*Math.cos(a),y+ry*r*Math.sin(a)];
  const steps=Array.from({length:n+1},(_,i)=>{
    const a=angle(i), y=315.5-i*rise, inner=.24, outer=1, thick=4.8;
    const corners=[pt(a-.23,inner,y),pt(a-.23,outer,y),pt(a+.23,outer,y),pt(a+.23,inner,y)];
    const foot=pt(a,.66,y-1.2), railOuter=pt(a,1.03,y-26), railInner=pt(a,.2,y-10);
    return {corners,foot,railOuter,railInner,a,y,thick};
  });
  const path=pts=>pts.map((p,i)=>`${i?'L':'M'}${p[0]} ${p[1]}`).join(' ');
  return <div className="education-staircase" aria-hidden="true">
    <svg viewBox="0 0 250 344" fill="none" focusable="false">
      <defs>
        <linearGradient id="stair43-step" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#74727a"/><stop offset=".45" stopColor="#383842"/><stop offset="1" stopColor="#16171c"/></linearGradient>
        <linearGradient id="stair43-riser" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#2f3138"/><stop offset="1" stopColor="#0f1014"/></linearGradient>
        <linearGradient id="stair43-rail" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#9b98a1"/><stop offset=".55" stopColor="#52515a"/><stop offset="1" stopColor="#1a1c21"/></linearGradient>
        <radialGradient id="stair43-glow"><stop stopColor="#c12d40" stopOpacity=".22"/><stop offset="1" stopColor="#c12d40" stopOpacity="0"/></radialGradient>
      </defs>
      <ellipse cx="130" cy="325.5" rx="108" ry="15" fill="url(#stair43-glow)"/>
      <ellipse cx="130" cy="323.5" rx="84" ry="7" fill="#090a0d" opacity=".72"/>
      <path d="M120 36h10v271.5h-10z" fill="url(#stair43-rail)" stroke="#7d7a84" strokeWidth=".8" rx="5"/>
      <ellipse cx="125" cy="316.5" rx="25" ry="6.5" fill="#23242a" stroke="#55545d" strokeWidth=".8"/>
      {steps.map(({corners,foot,railOuter,railInner,thick},i)=><g key={i}>
        <path d={path([corners[1],corners[2],[corners[2][0],corners[2][1]+thick],[corners[1][0],corners[1][1]+thick]])+'Z'} fill="url(#stair43-riser)" stroke="#393942" strokeWidth=".6"/>
        <path d={path(corners)+'Z'} fill="url(#stair43-step)" stroke="#6a6871" strokeWidth=".72"/>
        <path d={path([corners[1],corners[2]])} stroke="#cc4150" strokeWidth="1.5" opacity=".88"/>
        <path d={`M${railOuter[0]} ${railOuter[1]+26.5}V${railOuter[1]}`} stroke="url(#stair43-rail)" strokeWidth="1.6"/>
        <path d={`M${railInner[0]} ${railInner[1]+13}V${railInner[1]}`} stroke="#5b5c65" strokeWidth="1.1" opacity=".85"/>
        <circle className="stair-foothold" data-step={i} cx={foot[0]} cy={foot[1]} r=".2" opacity="0"/>
      </g>)}
      <path d={path(steps.map(s=>s.railOuter))} stroke="#17191e" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d={path(steps.map(s=>s.railOuter))} stroke="url(#stair43-rail)" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"/>
      <path d={path(steps.map(s=>s.railInner))} stroke="#76737a" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" opacity=".85"/>
      <path d={path(steps.map(s=>[s.railOuter[0],s.railOuter[1]+1.1]))} stroke="#d14b5a" strokeWidth=".7" opacity=".72"/>
      <circle cx="125" cy="36" r="6" fill="url(#stair43-rail)"/>
    </svg>
  </div>;
}


function getAchievementTrail(cards, width, height) {
  if(cards.length !== 3 || width <= 0 || height <= 0) return null;
  const centers=cards.map(c=>({x:c.left+c.width/2,top:c.top,bottom:c.top+c.height}));
  const stacked=Math.abs(centers[0].x-centers[1].x)<8;
  const extra=stacked?0:52;
  const path=centers.slice(0,-1).map((from,i)=>{
    const to=centers[i+1];
    if(stacked) {
      const gap=to.top-from.bottom, bend=gap/2;
      return "M"+from.x+" "+from.bottom+" C"+(from.x+12)+" "+(from.bottom+bend)+" "+(to.x-12)+" "+(to.top-bend)+" "+to.x+" "+to.top;
    }
    // Bow below both card edges so the energy line stays in the open space.
    const low=Math.max(from.bottom,to.bottom)+35;
    return "M"+from.x+" "+from.bottom+" C"+from.x+" "+low+" "+to.x+" "+low+" "+to.x+" "+to.bottom;
  }).join(" ");
  return {path,width,height:height+extra,stacked};
}

function AchievementEnergyTrail({active}) {
  const svgRef=useRef(null);
  const [drawing,setDrawing]=useState(null);
  useEffect(()=>{
    const grid=svgRef.current?.parentElement;
    if(!grid)return;
    const cards=Array.from(grid.querySelectorAll(".milestone-card"));
    const update=()=>{
      const next=getAchievementTrail(cards.map(card=>({left:card.offsetLeft,top:card.offsetTop,width:card.offsetWidth,height:card.offsetHeight})),grid.clientWidth,grid.clientHeight);
      if(next)setDrawing(old=>old&&old.path===next.path&&old.width===next.width&&old.height===next.height?old:next);
    };
    update();
    const observer=typeof ResizeObserver!=="undefined"?new ResizeObserver(update):null;
    observer?.observe(grid);
    cards.forEach(card=>observer?.observe(card));
    window.addEventListener("resize",update);
    return ()=>{observer?.disconnect();window.removeEventListener("resize",update);};
  },[]);
  return (
    <svg ref={svgRef} className="achievement-energy-trail" aria-hidden="true" focusable="false"
      data-active={active} viewBox={drawing?"0 0 "+drawing.width+" "+drawing.height:"0 0 1 1"}
      style={{height:drawing?drawing.height:0}} fill="none" preserveAspectRatio="none">
      {drawing&&<>
        <path d={drawing.path} className="achievement-energy-halo" strokeLinecap="round"/>
        <path d={drawing.path} className="achievement-energy-line" strokeLinecap="round"/>
        <path d={drawing.path} className="achievement-energy-pulse" pathLength="1" strokeLinecap="round"/>
      </>}
    </svg>
  );
}

function HackathonWorkstation() {
  return (
    <div className="achievement-workstation" aria-hidden="true">
      <svg viewBox="0 0 340 220" fill="none" focusable="false">
        <defs>
          <linearGradient id="ws36-desk" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#4b4448"/><stop offset="1" stopColor="#28272b"/></linearGradient>
          <linearGradient id="ws36-metal" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#626269"/><stop offset=".45" stopColor="#2d2d33"/><stop offset="1" stopColor="#17171c"/></linearGradient>
          <linearGradient id="ws36-screen" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#26333b"/><stop offset="1" stopColor="#121a20"/></linearGradient>
          <linearGradient id="ws36-chair" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#39383d"/><stop offset="1" stopColor="#17171c"/></linearGradient>
          <radialGradient id="ws36-floor"><stop stopColor="#9b2834" stopOpacity=".22"/><stop offset="1" stopColor="#9b2834" stopOpacity="0"/></radialGradient>
          <radialGradient id="ws36-light"><stop stopColor="#f5bc81" stopOpacity=".18"/><stop offset="1" stopColor="#f5bc81" stopOpacity="0"/></radialGradient>
        </defs>
        <ellipse cx="161" cy="204" rx="159" ry="15" fill="url(#ws36-floor)"/>
        <ellipse cx="157" cy="207" rx="136" ry="6" fill="#08080a" opacity=".65"/>
        {/* Powder-coated desk frame, with rear bracing and visible front legs. */}
        <path d="M53 117L53 184 60 187 60 118M274 112L274 179 281 182 281 111" fill="#222228" stroke="#414147" strokeWidth="1"/>
        <path d="M55 179L278 173" stroke="#333338" strokeWidth="4"/>
        <path d="M30 129V205L39 208V128M306 123V199L297 202V123" fill="url(#ws36-metal)" stroke="#505057" strokeWidth=".8"/>
        <path d="M36 133L36 202M301 129V198" stroke="#71666a" opacity=".35"/>
        <path d="M23 124L60 106 281 104 314 119 283 136 23 132Z" fill="url(#ws36-desk)" stroke="#5c5155" strokeWidth="1"/>
        <path d="M23 124L283 127 314 119V127L283 136 23 132Z" fill="#252429" stroke="#43393d" strokeWidth=".8"/>
        <path d="M27 130L281 133 310 125" stroke="#c63948" strokeWidth="1.2" opacity=".65"/>
        {/* Open laptop; small editor window and syntax-coloured code. */}
        <g transform="translate(89 47)">
          <path d="M4 2H105Q109 2 110 6L116 64H0L-1 7Q-1 2 4 2Z" fill="url(#ws36-metal)" stroke="#777880" strokeWidth="1.1"/>
          <path d="M6 8H103L108 57H5Z" fill="url(#ws36-screen)" stroke="#141418"/>
          <path d="M6 8H103L104 15H6Z" fill="#31343b"/>
          {[0,1,2].map(i=><circle key={i} cx={10+i*5} cy="11.5" r="1.2" fill={['#df626b','#c4a16e','#78a99a'][i]}/>)}
          <path d="M7 16H25V56H7Z" fill="#20272e"/>
          <path d="M10 20H20M10 25H18M12 30H21M12 35H19M10 40H20" stroke="#78828c" strokeWidth=".9" opacity=".8"/>
          {Array.from({length:8},(_,i)=><g key={i}><path d={`M30 ${20+i*4.5}h${7+(i*7)%13}`} stroke={i%2?'#cc899f':'#8cb9c6'} strokeWidth="1.4" strokeLinecap="round"/><path d={`M${42+(i*7)%13} ${20+i*4.5}h${12+(i*3)%19}`} stroke={i%3?'#b4c6a0':'#e5b47c'} strokeWidth="1.4" strokeLinecap="round" opacity=".85"/></g>)}
          <rect className="workstation-cursor" x="50" y="51" width="1" height="3.5" fill="#e0e7e9"/>
          <circle cx="54" cy="5" r=".9" fill="#17171d"/>
          <path d="M0 63H116L136 75Q136 78 130 79H-16Q-20 78-18 75Z" fill="url(#ws36-metal)" stroke="#686970" strokeWidth=".8"/>
          <path d="M4 65H112L123 71H-5Z" fill="#22232a"/>
          {[0,1,2].map(i=><path key={i} d={`M${6-i*3} ${66.5+i*1.8}H${111+i*3}`} stroke="#77777d" strokeWidth=".5" strokeDasharray="4 1.8"/>)}
          <path d="M45 72H70L73 75H42Z" fill="#52535b" stroke="#85838a" strokeWidth=".4"/>
          <path d="M-15 78H130" stroke="#97949c" strokeWidth=".6" opacity=".6"/>
        </g>
        {/* Paper notebook and pen */}
        <g transform="translate(222 110) rotate(-7)">
          <path d="M0 0H34L47 12H11Z" fill="#131316" stroke="#695d5c" strokeWidth=".7"/>
          <path d="M3 0H33L43 10H12Z" fill="#aaa3a0"/>
          {[0,1,2,3].map(i=><path key={i} d={`M${9+i*2} ${2+i*1.8}h23`} stroke="#777477" strokeWidth=".5"/>)}
          <path d="M11 12L47 12V14H11Z" fill="#5b5557"/>
          <path d="M11 -1L37 8" stroke="#bc3442" strokeWidth="1.8" strokeLinecap="round"/>
        </g>
        {/* Coffee cup and steam */}
        <g transform="translate(65 90)">
          <ellipse cx="0" cy="29" rx="13" ry="3" fill="#141215" opacity=".6"/>
          <path d="M-10 7L-7 27Q0 30 7 27L10 7" fill="#8f817b" stroke="#b2a39a" strokeWidth=".6"/>
          <path d="M-9 12L-7 23Q0 25 7 23L9 12Z" fill="#5e393b"/>
          <ellipse cy="7" rx="11" ry="3.5" fill="#beb4aa"/>
          <ellipse cy="7" rx="8" ry="2.1" fill="#412b23"/>
          <g className="workstation-steam" stroke="#c5b6ac" strokeWidth=".85" strokeLinecap="round"><path d="M-3 2Q-8 -4 -3 -9T-4 -19"/><path d="M4 1Q9 -6 4 -10T5 -20" opacity=".55"/></g>
        </g>
        {/* Lanyard drapes from the desktop; generic participant badge. */}
        <path d="M213 122Q202 132 207 142T222 156Q229 143 223 132L217 123" stroke="#c33745" strokeWidth="2" strokeLinecap="round"/>
        <g transform="translate(213 151) rotate(-9)"><rect width="20" height="26" rx="2" fill="#27272d" stroke="#96949a" strokeWidth=".65"/><rect x="2" y="2" width="16" height="6" rx=".6" fill="#a72835"/><text x="10" y="6.7" textAnchor="middle" fontSize="3.6" fontWeight="700" fill="#f3e9e9">HACKATHON</text><circle cx="10" cy="13" r="3.4" fill="#77737a"/><path d="M4 19H16M6 22H14" stroke="#a5a0a4" strokeWidth=".7"/></g>
        {/* Small adjustable task lamp and warm light pool. */}
        <ellipse cx="260" cy="86" rx="61" ry="44" fill="url(#ws36-light)"/>
        <g transform="translate(282 108)">
          <ellipse cx="0" cy="0" rx="13" ry="4" fill="#28282d" stroke="#5d5759" strokeWidth=".7"/>
          <path d="M0 -2L-3 -34 -22 -53" stroke="#666168" strokeWidth="4" strokeLinecap="round"/>
          <path d="M0 -2L-3 -34 -22 -53" stroke="#929096" strokeWidth=".7" strokeLinecap="round"/>
          <circle cx="-3" cy="-34" r="3" fill="#3e3b40" stroke="#8b8386" strokeWidth=".7"/>
          <path d="M-22 -54Q-32 -60 -39 -52L-47 -40 -22 -32 -17 -45Q-16 -50 -22 -54Z" fill="url(#ws36-metal)" stroke="#646068" strokeWidth=".8"/>
          <path d="M-47 -40L-22 -32" stroke="#f9c38e" strokeWidth="2" strokeLinecap="round"/>
        </g>
        {/* Office chair, tucked beside the desk. */}
        <g transform="translate(64 136)">
          <path d="M-9 30L-10 50M-10 50L-31 58M-10 50L11 58M-10 50L-10 61" stroke="#55545c" strokeWidth="2.5" strokeLinecap="round"/>
          <g fill="#17171c" stroke="#55545c" strokeWidth=".65"><circle cx="-31" cy="59" r="3"/><circle cx="11" cy="59" r="3"/><circle cx="-10" cy="62" r="3"/></g>
          <path d="M-32 24Q-32 18 -24 18L5 18 17 28Q18 33 10 34H-24Q-32 32 -32 24Z" fill="url(#ws36-chair)" stroke="#5b585e" strokeWidth=".8"/>
          <path d="M-37 -20Q-36 -26 -29 -25L-9 -23Q-4 -22 -4 -16L-5 16Q-5 20 -12 20L-30 19Q-37 18 -38 12Z" fill="url(#ws36-chair)" stroke="#605b63" strokeWidth="1"/>
          <path d="M-32 -20L-31 14M-27 -20L-26 14M-22 -19L-21 15M-17 -18L-16 15M-12 -17L-11 15" stroke="#555159" strokeWidth=".5" opacity=".55"/>
          <path d="M-32 16V28M10 17V28" stroke="#6d676c" strokeWidth="2"/>
          <path d="M-38 16H-24M5 17H17" stroke="#39383d" strokeWidth="4" strokeLinecap="round"/>
        </g>
      </svg>
    </div>
  );
}

function ContactFinale() {
  const bubbles = Array.from({ length: 15 }, (_, i) => ({
    x: 5 + (i * 17 % 90), y: 10 + (i * 23 % 65), size: 5 + (i * 7 % 14),
    delay: -(i * 1.7), dur: 9 + (i * 3 % 8),
  }));
  return (
    <div className="contact-finale" aria-hidden="true">
      <div className="contact-sky-glow" />
      <svg className="finale-stars" viewBox="0 0 1200 650" preserveAspectRatio="none">
        {Array.from({length: 65}, (_,i) => <circle key={i} cx={(i*173.71+37)%1200} cy={(i*79.13+21)%360} r={.45+(i%4)*.22} fill={i%7===0?'#f7a4a0':'#eee5e4'} opacity={.12+(i%5)*.075}/>)}
      </svg>
      <div className="contact-red-moon">
        <svg viewBox="109.15384615384616 38.7 272.88461538461536 280.575" aria-hidden="true">
          <image href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAgQAAAGDCAYAAABUXwhrAABgq0lEQVR42uz9ebSl13nfd36fvfc7nfmOdWtEASBAgqNASdRkSZZli4lip9PwUnfHZlbbyooc2YpXJ+60V4denayO6bWctN1uL6XtdtLqLDdlx+0IjjzIokxJJmmR4giSADFXASjUXHc88zvsvfuP99xCkZRlDQSIKjwfrFPn1nTr4n3PPe/vffbezwallFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSb6TIh50eBXUvET0ESin1uwwDP/LRIYeHCevjBb/6haXwuNejou52mnCVUup3EwYW0bL5n2aENGG4C5u3JO6yFGj06Ki7mdFDoJRSvwt/cmmZjS2L3QKT5QzvL3hkM4+PYfXgKA0ESin1VvFn8kB34Mk6nuksoym7NGdzlmR6cNTdTIcMlFLqd0E+KA1wM0JO+W+fw3c7fO/9BvNEqUdHaYVAKaXeasEAljBusDFlL/RZfudIhw2UBgKllHpL6iwYdsDHTY42T3PU3dBjojQQKKXUW45dcjIByQpCtk71/hMREj0uSgOBUkq9pWwuuHFlj7ho6BXrZFtngRMAMUYdPlB3FW1MpJRSvw+RwRqDkw9w/tQ50jzhwvOvcnDhaWKciog2LFJ3DV1loJRSvy/jBePxHq/Oc3YefAfF6TNkm4eIXAA0EKi7hg4ZKKXU74PAku/niINXD7k+mZElm+Sjc8Ba5EHtTaA0ECil1FvGDjPgiO2BkOUFvrwP1h7gkYfW9OAoDQRKKfVWqRI8TgXMmM932T8YU1ZdkpPneebyKP7oX+ke/7lItJGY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" width="516" height="387" />
        </svg>
      </div>
      <div className="finale-cloud cloud-one"/><div className="finale-cloud cloud-two"/>
      <div className="finale-shooting-star"/>
      <div className="contact-road"><div className="contact-road-divider"/></div>
      <div className="finale-sidewalk"/>
      <svg className="finale-campus" viewBox="0 0 540 340" fill="none">
        <defs>
          <linearGradient id="ai-lab-glass" x1="0" y1="0" x2=".8" y2="1"><stop stopColor="#4b535e"/><stop offset=".35" stopColor="#252b36"/><stop offset="1" stopColor="#14171e"/></linearGradient>
          <linearGradient id="ai-lab-dark" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#30353f"/><stop offset="1" stopColor="#13151b"/></linearGradient>
          <linearGradient id="ai-lab-lit" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#b3aaa0"/><stop offset=".16" stopColor="#7b7374"/><stop offset=".65" stopColor="#45434a"/><stop offset="1" stopColor="#24272e"/></linearGradient>
          <linearGradient id="ai-lab-metal" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#747783"/><stop offset=".25" stopColor="#40434e"/><stop offset="1" stopColor="#1b1e26"/></linearGradient>
          <linearGradient id="ai-lab-entrance" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#b6a394"/><stop offset=".22" stopColor="#6a6262"/><stop offset="1" stopColor="#26282e"/></linearGradient>
          <radialGradient id="ai-lab-reflection"><stop stopColor="#b9a99f" stopOpacity=".2"/><stop offset="1" stopColor="#b9a99f" stopOpacity="0"/></radialGradient>
          <radialGradient id="ai-lab-red"><stop stopColor="#db394a" stopOpacity=".23"/><stop offset="1" stopColor="#db394a" stopOpacity="0"/></radialGradient>
        </defs>
        {/* Distant low research wing, with a pitched roof rather than a rectangular office tower. */}
        <path d="M289 175L426 105 521 155V300H289Z" fill="url(#ai-lab-dark)" stroke="#3b3e47"/>
        <path d="M426 105L521 155V300H426Z" fill="#1d2029" stroke="#393b44"/>
        <path d="M285 170L425 99 526 152 521 160 426 110 289 181Z" fill="url(#ai-lab-metal)"/>
        {Array.from({length:4},(_,r)=>Array.from({length:4},(_,c)=>{
          const x=433+c*21, y=125+c*11+r*34;
          return <path key={`rear-${r}-${c}`} d={`M${x} ${y}l17 9v24l-17 -9z`} fill={(r+c*3)%5===0?'url(#ai-lab-lit)':'#272d36'} stroke="#4d505a" strokeWidth=".65"/>;
        }))}
        {/* Faceted main laboratory: two glass faces meet at a sharp, leaning ridge. */}
        <path d="M54 105L270 26 329 286 12 286Z" fill="url(#ai-lab-glass)" stroke="#626773" strokeWidth="1"/>
        <path d="M270 26L407 109 478 286H329Z" fill="url(#ai-lab-dark)" stroke="#555863" strokeWidth="1"/>
        {[
          { corners:[[54,105],[270,26],[329,286],[12,286]], cols:9,rows:5,side:false },
          { corners:[[270,26],[407,109],[478,286],[329,286]], cols:5,rows:5,side:true }
        ].map(({corners,cols,rows,side},face)=>{
          const pt=(u,v)=>[0,1].map(k=>(1-v)*((1-u)*corners[0][k]+u*corners[1][k])+v*((1-u)*corners[3][k]+u*corners[2][k]));
          const points=(...uv)=>uv.map(([u,v])=>pt(u,v).map(n=>n.toFixed(2)).join(',')).join(' ');
          return <g key={face}>
            {Array.from({length:rows},(_,r)=>Array.from({length:cols},(_,c)=>{
              const u=c/cols,v=r/rows,du=1/cols,dv=1/rows,lit=(c*7+r*3+face*4)%13<5;
              return <g key={`${r}-${c}`}>
                <polygon points={points([u+.012,v+.012],[u+du-.012,v+.012],[u+du-.012,v+dv-.012],[u+.012,v+dv-.012])} fill={lit?'url(#ai-lab-lit)':(side?'url(#ai-lab-dark)':'url(#ai-lab-glass)')} stroke="#7b808a" strokeOpacity=".32" strokeWidth=".6"/>
                {lit?<>
                  <polyline points={points([u+.02,v+.04],[u+du-.02,v+.04])} stroke="#e8d5bf" strokeWidth="1.2" opacity=".72"/>
                  <polyline points={points([u+.025,v+dv*.72],[u+du-.025,v+dv*.72])} stroke="#171a21" strokeWidth="2"/>
                  <polygon points={points([u+du*.25,v+dv*.47],[u+du*.65,v+dv*.47],[u+du*.65,v+dv*.68],[u+du*.25,v+dv*.68])} fill="#1c252d" stroke="#7c8a94" strokeWidth=".45"/>
                  <polyline points={points([u+du*.30,v+dv*.53],[u+du*.58,v+dv*.53])} stroke="#95b1bc" strokeWidth=".7" opacity=".8"/>
                </>:<polygon points={points([u+.02,v+.015],[u+du-.02,v+.015],[u+.02,v+dv*.7])} fill="#d8e0ed" opacity=".045"/>}
              </g>;
            }))}
            {Array.from({length:rows+1},(_,r)=><polyline key={`floor-${r}`} points={points([0,r/rows],[1,r/rows])} stroke="#151820" strokeWidth="3.4"/>)}
            {Array.from({length:cols+1},(_,c)=><polyline key={`frame-${c}`} points={points([c/cols,0],[c/cols,1])} stroke="#4b505c" strokeWidth="1.1"/>)}
            {Array.from({length:3},(_,i)=><polyline key={`brace-${i}`} points={points([i/3,0],[(i+1)/3,1])} stroke="#b0b0bb" strokeOpacity=".38" strokeWidth="2.6"/>)}
          </g>;
        })}
        {/* Folded metal roof, structural ridge and restrained crimson lighting. */}
        <path d="M45 101L272 17 415 105 407 117 270 37 54 117Z" fill="url(#ai-lab-metal)" stroke="#777984" strokeWidth=".8"/>
        <path d="M54 117L270 37 407 117" stroke="#dc5360" strokeWidth="1.35" opacity=".85"/>
        <path d="M270 37L329 286" stroke="#868793" strokeWidth="4.5"/>
        <path d="M270 37L329 286" stroke="#d7d5db" strokeWidth=".7" opacity=".5"/>
        <path d="M54 117L12 286M407 117L478 286" stroke="#4b4e59" strokeWidth="3.8"/>
        {/* Projecting ground-floor lobby; angled canopy and glazed entrance. */}
        <path d="M62 246L301 235 344 261 344 300H46V260Z" fill="#20232c" stroke="#4d505b"/>
        <path d="M62 260L300 249V298H62Z" fill="url(#ai-lab-entrance)"/>
        <path d="M300 249L344 264V298H300Z" fill="#34343c"/>
        {Array.from({length:8},(_,i)=><path key={i} d={`M${62+i*34} ${260-i*1.57}V298`} stroke="#292b33" strokeWidth="2.1"/>)}
        <path d="M146 257L214 254V298H146Z" fill="#30343d" stroke="#99918b" strokeWidth=".85"/>
        <path d="M180 256V298M174 273V283M187 273V283" stroke="#b4acaa" strokeWidth="1.3"/>
        <path d="M42 250L298 231 355 258 62 267Z" fill="url(#ai-lab-metal)" stroke="#787984" strokeWidth=".8"/>
        <path d="M62 267L355 258V265L62 274Z" fill="#191b23"/>
        <path className="campus-entry-light" d="M65 274L351 265" stroke="#ec5664" strokeWidth="1.6"/>
        <path d="M65 274V299M348 265V299" stroke="#53545f" strokeWidth="3.4"/>
        <path d="M12 299H478L497 307H0Z" fill="#33343c" stroke="#50515a" strokeWidth=".6"/>
        <path d="M0 307H497L516 314H0Z" fill="#23252e"/>
        <ellipse cx="182" cy="319" rx="157" ry="13" fill="url(#ai-lab-reflection)"/>
        <ellipse cx="203" cy="321" rx="139" ry="10" fill="url(#ai-lab-red)"/>
      </svg>
      <div className="contact-parked-scene">
        <svg className="finale-car-and-hero" viewBox="0 0 180 84" fill="none">
          <defs><radialGradient id="finale-tail-light"><stop stopColor="#e82132" stopOpacity=".3"/><stop offset="1" stopColor="#e82132" stopOpacity="0"/></radialGradient></defs>
          <ellipse cx="75" cy="77" rx="72" ry="3.2" fill="#050507" opacity=".65"/>
          <ellipse cx="133" cy="78" rx="26" ry="5" fill="url(#finale-tail-light)"/>
          <image href={CAR_SPRITE} x="5" y="35" width="139" height="41.52" preserveAspectRatio="xMidYMax meet"/>
          <ellipse cx="150" cy="79" rx="15" ry="1.5" fill="#08080a" opacity=".6"/>
          <image href={CONTACT_SEATED_HERO} x="115" y="27" width="45" height="51" preserveAspectRatio="xMidYMax meet"/>
        </svg>
      </div>
      <div className="contact-bubbles">
        {bubbles.map((b,i)=><span key={i} className="contact-bubble" style={{'--x':`${b.x}%`,'--y':`${b.y}%`,'--size':`${b.size}px`,'--delay':`${b.delay}s`,'--dur':`${b.dur}s`}}/>)}
      </div>

    </div>
  );
}

/* PAGE 1 ONLY — natural-colour particle portrait + metallic world map.
   The canvas samples the original photo RGB values (no grayscale filter).
   Natural Earth land outlines (public domain), simplified for display. */
const HOME_WORLD_LAND = "M152.5,116.0L151.2,115.0L150.6,115.1L149.3,116.3L150.0,117.0L148.8,117.5L148.5,116.7L147.9,116.8L147.6,116.2L146.1,116.0L146.0,116.3L145.1,115.8L144.9,114.9L143.0,113.5L142.8,114.2L142.1,113.7L142.1,112.5L141.7,112.3L142.0,112.1L139.3,109.5L139.8,109.4L139.5,109.0L138.1,109.2L134.3,108.1L131.3,105.7L129.4,104.9L126.8,105.7L120.8,103.6L119.3,102.5L117.1,102.0L114.3,99.7L114.0,99.0L114.4,98.9L114.6,97.6L113.6,95.7L110.2,92.4L109.0,91.8L109.0,90.6L107.5,89.6L107.1,88.6L106.3,88.5L104.9,87.1L103.6,84.0L101.3,83.1L101.5,85.4L105.7,90.3L107.1,93.6L107.8,93.6L108.8,95.1L108.0,95.6L107.6,94.8L104.9,93.0L104.8,91.2L100.9,88.8L101.6,88.8L102.2,87.6L100.3,86.2L97.8,81.3L96.1,80.0L93.1,79.1L93.0,78.4L91.6,77.0L90.5,74.7L88.8,73.1L88.6,71.9L87.8,71.2L88.1,68.8L87.7,67.7L88.5,63.9L88.3,62.0L87.4,60.1L87.6,59.9L89.6,60.3L90.4,61.7L90.7,61.3L90.0,59.0L86.1,57.0L83.6,56.4L82.8,55.2L83.0,54.3L81.2,53.7L81.0,52.6L79.3,51.6L79.2,50.9L77.2,49.9L76.8,48.7L75.0,47.5L74.3,46.2L70.7,46.1L66.2,44.2L62.4,43.5L60.5,43.6L56.0,42.4L54.5,42.7L54.8,43.6L49.6,44.8L49.4,44.0L50.0,42.6L51.5,42.2L51.1,41.8L46.4,44.5L47.4,45.2L46.1,46.2L43.2,47.2L42.8,47.8L40.6,48.6L40.2,49.2L31.3,51.4L31.1,51.2L35.5,49.3L37.2,49.2L41.2,47.0L42.1,45.1L40.5,45.5L40.1,45.3L39.3,45.8L38.4,45.1L38.0,45.6L37.5,44.9L35.2,45.5L35.4,44.1L34.5,43.6L32.7,43.9L30.5,42.9L30.5,42.1L29.4,41.5L30.0,40.7L31.6,39.2L33.7,39.3L34.8,38.6L35.9,38.8L36.9,38.3L36.7,37.7L35.9,37.4L36.9,36.9L34.1,37.5L31.1,37.4L29.0,37.0L26.6,35.7L31.7,34.4L32.9,34.4L32.7,35.1L35.7,35.0L30.5,32.3L28.5,31.9L29.3,31.2L31.8,31.1L33.6,30.5L33.9,29.8L35.3,29.1L40.6,28.4L42.8,27.7L44.9,28.0L45.9,28.6L48.9,28.4L48.8,28.8L51.0,29.0L59.1,29.6L61.0,29.4L70.9,31.1L73.8,30.1L75.9,30.3L80.3,29.3L81.2,29.9L82.3,29.6L82.6,28.9L85.9,30.3L87.8,29.4L88.0,30.4L90.2,29.8L91.9,29.9L97.4,31.0L100.7,31.1L102.5,31.8L100.6,32.5L103.1,32.8L108.1,32.4L109.6,33.3L111.1,32.6L109.7,32.0L110.6,31.5L113.4,31.3L115.9,32.4L117.5,32.3L120.0,32.9L124.2,32.7L124.0,31.8L125.3,31.6L127.4,32.1L127.4,33.4L128.3,32.3L129.4,32.3L130.1,30.9L126.9,29.5L127.1,27.9L128.7,26.9L130.6,27.1L132.0,27.8L133.9,29.3L132.6,30.0L135.2,30.3L135.2,31.7L137.1,30.6L138.8,31.5L138.4,32.6L139.7,33.5L142.2,31.3L142.3,29.8L146.3,30.1L148.2,30.8L148.3,31.5L147.2,32.2L148.2,33.0L148.1,33.6L145.3,34.6L143.4,34.8L141.9,34.4L139.7,36.9L138.1,37.9L136.1,38.0L135.0,38.5L134.9,39.5L133.3,39.6L130.1,42.3L129.5,43.4L129.4,45.1L131.5,45.3L132.8,47.7L134.7,47.4L143.0,50.2L146.8,50.4L146.6,51.6L147.0,53.0L148.0,54.6L150.1,55.9L151.2,55.5L152.0,54.0L151.2,51.8L150.2,51.1L152.5,50.4L154.8,48.5L154.7,47.5L153.8,46.3L152.1,45.3L153.7,43.8L152.7,40.4L153.6,40.0L157.5,40.5L158.6,40.2L161.7,41.5L162.1,42.0L164.6,42.1L165.0,45.1L166.3,45.3L167.3,46.1L169.3,45.3L171.6,43.1L176.0,47.8L175.5,48.7L178.6,50.3L181.7,51.1L182.3,52.3L183.9,53.0L184.0,54.6L182.0,55.6L179.7,56.1L178.0,57.3L169.0,57.3L167.9,58.3L166.1,58.9L162.5,62.0L163.6,61.8L165.9,60.0L168.8,58.8L170.9,58.7L172.2,59.4L170.8,60.3L171.7,62.9L173.6,63.6L175.9,63.4L177.3,61.8L177.4,62.8L178.3,63.3L172.1,65.6L170.5,66.6L169.4,66.5L169.4,65.3L171.8,64.2L168.0,64.4L168.2,64.9L163.8,66.4L163.1,67.3L162.8,68.3L163.3,69.1L163.9,69.1L163.7,68.6L164.2,68.9L164.0,69.3L158.8,70.3L161.3,70.3L158.5,70.5L158.0,70.9L158.5,71.0L158.2,72.0L157.1,73.1L156.3,72.3L156.9,73.8L155.7,75.5L156.0,74.5L155.3,74.0L155.1,72.8L154.8,73.4L155.1,74.3L154.2,74.1L155.2,74.5L156.0,77.8L155.1,78.9L151.3,80.7L148.1,83.6L148.2,85.6L149.9,90.0L149.5,92.3L148.4,92.3L147.6,91.4L146.0,88.6L146.3,87.6L144.8,85.7L144.3,85.5L142.8,86.1L141.0,85.0L136.6,85.4L137.1,86.6L136.8,86.8L134.8,86.8L133.7,86.1L130.6,86.0L126.8,88.0L125.7,89.3L126.0,91.4L125.5,91.4L126.0,91.4L125.2,93.6L125.0,96.2L125.9,98.7L127.7,101.2L129.2,101.6L129.8,102.2L134.0,101.2L134.9,100.6L135.6,98.2L138.0,97.5L140.1,97.4L140.4,98.4L139.3,100.1L139.6,100.3L139.0,102.0L138.4,101.7L138.7,101.9L138.3,104.5L137.5,105.4L138.6,105.6L143.0,105.2L145.2,106.2L145.6,106.6L145.5,107.6L144.7,112.1L146.9,115.0L148.7,115.2L150.6,114.1L154.4,115.5L156.1,114.4L156.3,112.7L157.1,112.1L159.2,111.9L161.5,110.2L162.4,110.6L162.1,111.4L161.3,111.6L161.7,113.0L161.1,113.8L161.6,114.9L162.2,114.8L162.5,113.8L162.0,112.2L163.8,111.7L163.6,111.0L164.1,110.6L164.6,111.6L165.6,111.6L166.5,112.8L169.3,112.7L171.2,113.5L172.0,112.7L175.4,112.6L174.2,113.0L174.7,113.7L175.8,113.8L176.8,114.5L177.1,115.6L177.8,115.6L179.3,116.4L180.1,117.3L180.2,118.0L182.0,119.2L183.7,119.5L185.0,119.2L186.5,119.5L188.0,120.0L189.7,121.8L190.2,121.7L191.3,124.9L192.0,125.2L192.1,126.1L191.0,127.3L191.5,127.7L193.9,127.9L194.0,129.3L195.0,128.4L199.1,129.8L199.8,130.6L199.6,131.4L201.2,130.9L203.9,131.7L206.0,131.6L209.9,134.3L212.7,135.3L213.4,137.9L212.8,140.2L207.9,145.9L207.0,152.6L206.6,153.2L206.3,155.0L204.9,156.9L204.7,158.3L203.5,158.9L203.2,159.8L199.5,160.3L195.3,162.4L194.1,163.8L194.1,165.6L193.6,167.7L192.6,168.5L191.0,171.0L188.8,172.7L186.7,175.8L185.1,176.5L183.3,176.4L182.0,175.8L181.1,175.8L180.2,175.1L180.1,175.8L181.9,177.0L181.7,178.0L182.6,178.6L182.5,179.3L181.2,181.1L179.1,181.8L174.7,182.0L175.0,184.5L174.2,185.0L172.7,185.2L171.4,184.7L170.8,185.1L171.0,186.5L172.0,186.9L172.7,186.5L173.2,187.2L170.7,188.5L170.2,190.7L168.9,190.7L167.8,191.4L167.4,192.4L168.8,193.4L170.1,193.7L169.6,195.0L168.0,195.8L167.1,197.4L165.2,198.6L165.7,200.1L166.6,200.9L164.8,200.8L162.8,201.7L162.6,203.0L160.4,202.5L157.1,200.8L156.6,199.9L157.0,199.1L156.3,198.1L156.1,195.7L156.7,194.4L158.2,193.3L156.1,192.9L157.4,191.7L157.9,189.3L159.5,189.8L160.2,186.9L159.3,186.6L158.8,188.3L157.9,188.1L158.9,183.5L159.5,182.6L159.0,179.6L159.6,179.6L162.0,173.0L161.7,170.9L162.1,169.7L161.9,168.0L162.7,166.3L163.9,157.6L163.8,155.3L163.5,153.3L162.1,152.5L162.0,151.9L155.6,148.1L155.0,147.0L155.2,146.5L150.3,137.7L148.3,136.2L148.7,135.6L148.0,134.2L150.3,131.3L150.0,130.7L149.5,131.4L148.6,130.7L148.9,130.4L148.7,129.1L149.2,128.9L149.9,126.5L151.6,125.7L151.4,125.2L151.9,125.1L152.2,123.9L152.9,123.8L154.0,122.2L153.5,121.9L153.5,118.2L152.5,117.1L152.2,116.3L152.5,116.0Z M43.7,100.9L43.8,99.2L45.3,100.3L44.0,101.1L43.7,100.9Z M43.6,98.5L43.0,98.8L42.6,98.3L42.7,98.2L43.6,98.5Z M40.8,97.2L41.3,97.7L41.2,97.8L40.6,97.8L40.4,97.4L40.8,97.2Z M154.9,97.9L158.2,99.2L157.1,99.7L153.1,99.8L154.1,99.0L152.6,98.6L151.8,97.4L147.0,96.3L147.5,95.9L146.1,95.8L144.3,96.9L143.0,96.9L145.4,95.4L149.1,95.3L151.0,96.2L152.3,96.1L154.9,97.9Z M151.5,90.6L151.4,90.1L153.0,90.0L153.1,90.4L151.5,90.6Z M82.3,56.5L85.9,57.2L89.1,59.7L88.4,59.9L86.1,59.2L84.2,57.9L82.7,57.6L82.3,56.5Z M75.5,52.2L75.5,51.8L77.6,51.8L77.1,53.4L78.3,54.5L76.9,53.9L75.5,52.2Z M47.5,46.4L49.0,47.0L46.4,48.2L45.7,47.8L45.5,47.2L47.5,46.4Z M30.2,43.7L29.3,43.9L27.6,43.3L30.1,43.2L30.2,43.7Z M150.1,40.3L151.0,40.6L150.5,41.3L149.5,40.8L150.1,40.3Z M147.4,39.5L145.7,40.6L144.7,40.5L144.4,40.2L145.4,39.5L147.4,39.5Z M23.1,38.9L21.5,38.8L21.6,38.3L25.8,39.0L24.7,39.4L23.1,38.9Z M145.6,37.9L142.3,39.3L141.8,38.5L139.9,38.6L141.1,37.9L141.8,35.6L142.8,35.7L143.0,36.3L143.8,36.1L147.7,37.4L147.8,38.0L148.9,37.9L149.9,38.4L148.6,38.8L146.4,38.5L145.6,37.9Z M20.4,37.4L18.6,37.6L15.6,36.7L15.3,36.1L12.3,36.1L11.5,35.6L11.8,35.0L10.2,35.4L10.8,36.0L10.0,36.6L10.0,31.1L17.1,33.5L17.0,34.4L17.9,34.7L17.6,33.7L21.4,33.9L24.1,35.2L22.8,35.8L20.5,36.0L20.4,37.4Z M124.5,29.4L128.1,30.8L127.2,31.3L124.2,31.1L122.3,30.4L124.5,29.4Z M119.1,30.8L118.6,31.3L113.7,30.7L103.4,31.7L102.6,31.0L99.4,30.8L97.7,29.7L104.6,29.1L96.9,28.8L96.2,28.3L99.4,27.8L94.8,27.4L97.0,25.8L100.7,25.0L102.2,25.2L101.5,25.9L104.6,25.5L106.5,26.2L108.1,25.5L109.4,25.9L110.5,27.3L111.2,26.7L110.2,25.3L111.5,25.1L114.4,25.9L115.7,28.2L120.6,29.6L120.5,30.2L118.2,30.3L119.1,30.8Z M10.0,28.4L10.2,27.4L13.4,27.8L11.8,28.3L10.0,28.4Z M126.6,27.3L124.3,27.8L122.9,27.7L118.5,26.1L118.5,25.6L121.4,25.8L119.8,24.9L121.5,24.2L125.7,24.3L126.0,24.7L124.7,25.4L126.8,26.0L126.6,27.3Z M93.4,27.7L89.7,28.3L88.9,27.7L85.7,27.0L88.5,24.4L87.1,23.6L91.8,23.4L97.4,23.7L100.3,24.7L95.1,26.1L93.4,27.1L93.4,27.7Z M127.6,24.8L129.7,23.8L135.3,24.2L133.2,25.4L131.5,25.7L130.0,26.8L128.4,26.7L127.6,25.5L127.6,24.8Z M112.3,24.8L114.6,24.5L115.7,24.8L114.5,25.7L112.3,24.8Z M155.2,25.6L150.3,25.7L148.8,24.9L148.8,24.4L152.7,24.5L155.1,25.3L155.2,25.6Z M130.2,23.2L128.1,23.1L126.5,22.7L127.2,22.1L129.2,21.7L130.9,22.6L130.2,23.2Z M102.6,23.0L105.5,22.4L97.2,22.3L99.1,20.9L100.4,20.5L104.4,21.0L106.9,21.8L109.3,21.9L107.3,20.6L108.6,20.1L110.0,20.3L111.1,21.4L113.8,21.2L114.0,21.9L113.2,22.6L104.9,23.4L102.8,23.4L102.6,23.0Z M126.6,19.6L133.8,20.1L135.0,20.6L134.6,21.1L137.1,21.7L148.4,21.6L149.9,22.1L150.2,22.7L147.3,23.4L138.6,23.5L132.6,22.8L132.0,21.4L130.5,20.8L126.0,20.1L126.6,19.6Z M118.4,20.7L124.1,20.2L125.2,20.8L125.2,21.6L124.6,22.6L122.3,22.7L120.8,22.5L120.8,21.7L118.5,21.8L118.4,20.7Z M99.1,20.0L91.9,21.3L90.0,21.0L95.3,19.1L99.3,18.9L99.1,20.0Z M127.4,19.0L127.0,18.6L130.8,18.9L130.0,19.1L127.4,19.0Z M107.7,18.8L105.1,19.2L103.1,18.8L104.2,18.3L108.2,18.4L107.7,18.8Z M123.9,17.2L128.2,17.8L127.8,18.3L125.8,18.6L124.6,18.3L123.9,17.2Z M116.1,17.5L114.4,17.1L114.3,16.6L120.8,17.3L122.5,18.5L114.8,17.9L116.1,17.5Z M108.5,17.6L104.4,17.8L105.9,17.2L108.5,17.6Z M140.2,16.1L141.9,16.5L137.4,18.0L134.9,18.1L132.0,17.9L130.5,17.3L130.5,16.8L131.6,16.5L129.0,16.5L126.6,15.4L128.5,14.3L130.0,14.2L129.4,13.9L132.6,13.8L134.4,14.6L139.1,15.2L140.2,16.1Z M159.4,203.1L157.5,201.6L162.4,203.3L163.6,201.7L164.9,201.1L165.9,201.3L167.1,203.0L170.9,204.2L170.3,204.9L169.0,204.9L168.3,204.5L167.8,205.0L165.9,205.4L162.6,204.7L159.4,203.1Z M177.0,200.8L176.3,200.2L178.0,199.3L179.2,199.7L180.0,199.1L181.1,199.8L180.7,200.3L178.8,200.7L178.2,200.2L177.0,200.8Z M243.9,116.7L243.5,115.1L241.6,113.3L241.2,112.4L239.5,111.5L238.7,110.6L238.6,108.6L237.3,107.0L237.9,106.7L239.0,105.0L239.4,102.2L239.2,99.5L238.1,98.2L238.2,97.0L239.2,95.8L239.6,94.4L240.9,93.3L241.8,90.8L242.7,90.3L244.3,88.3L245.6,88.2L248.6,85.7L248.3,84.0L249.0,82.0L249.9,81.1L252.3,79.8L253.7,77.5L254.7,77.5L255.6,78.1L259.0,78.4L264.1,76.4L269.4,76.2L270.8,75.6L273.8,75.9L275.3,75.3L276.3,75.5L276.3,76.2L277.4,75.7L277.5,75.9L276.8,76.6L276.8,77.3L277.3,77.6L277.1,78.8L276.2,79.5L276.5,80.3L277.2,80.3L278.1,81.2L283.3,82.4L284.0,83.7L288.7,85.2L290.1,84.2L289.7,83.1L290.2,82.5L292.2,81.6L294.1,81.9L294.5,82.5L296.9,82.9L297.2,83.4L299.1,83.4L302.5,84.4L304.1,83.5L305.4,83.4L306.4,83.6L306.7,84.3L307.1,83.8L309.3,84.2L310.4,83.4L312.4,79.1L312.3,78.0L312.6,77.4L312.1,76.8L312.6,76.3L310.6,76.1L309.6,76.9L307.5,77.0L306.4,76.3L304.9,76.3L304.5,76.8L303.6,77.0L302.2,76.3L300.7,76.3L299.9,74.9L298.8,74.1L299.5,73.0L298.6,72.4L300.2,71.0L302.3,71.0L302.9,69.9L305.6,70.1L308.9,68.8L311.2,68.7L315.7,70.3L318.5,70.2L320.2,69.5L320.0,67.9L313.3,64.3L314.4,64.0L315.5,62.9L314.7,62.3L316.8,61.7L316.8,61.4L310.9,62.8L311.0,63.7L313.1,63.9L312.9,64.4L309.4,65.5L308.7,65.2L309.0,64.6L307.4,64.1L309.0,63.4L308.6,63.1L306.4,62.7L306.3,62.2L305.0,62.4L303.5,64.6L302.4,64.7L302.0,66.4L300.7,68.0L301.4,69.3L302.6,69.8L302.3,70.1L300.7,70.2L298.9,71.4L298.5,70.4L296.9,70.3L295.2,70.6L296.2,71.4L295.5,71.7L294.7,71.7L293.9,70.9L293.7,71.2L294.7,72.7L294.2,73.0L295.6,74.1L295.7,74.9L294.4,74.5L294.8,75.2L293.9,75.4L294.4,76.6L293.5,76.6L292.3,76.0L291.6,74.0L289.9,71.7L289.2,71.2L289.4,69.2L288.4,68.4L284.4,66.7L283.2,65.7L283.5,65.6L282.9,64.5L282.0,64.3L281.5,64.9L281.1,64.4L281.5,63.8L280.4,63.6L279.3,64.1L279.2,65.2L279.6,65.9L280.9,66.6L281.6,67.7L283.2,68.9L284.3,68.9L284.6,69.2L284.2,69.4L287.9,71.4L287.6,71.9L286.8,71.2L285.6,71.0L285.0,71.9L286.0,72.4L285.9,73.1L285.3,73.2L284.5,74.4L284.0,74.5L284.6,73.0L283.6,71.5L281.1,69.9L278.9,69.2L276.7,67.5L276.3,66.1L274.4,65.5L271.1,67.2L268.4,66.8L266.3,67.3L266.3,69.0L264.9,69.9L263.1,70.2L261.6,72.6L262.2,73.4L261.3,74.0L261.0,74.9L260.0,75.2L259.0,76.3L255.9,76.3L254.5,77.3L253.8,77.2L252.9,75.9L249.5,76.0L249.6,74.0L248.7,73.4L249.7,70.5L249.4,68.0L248.8,67.4L250.8,66.4L259.3,66.8L260.1,66.0L260.3,63.2L257.9,61.0L255.7,60.5L255.6,59.4L257.4,59.1L259.7,59.5L259.3,57.9L260.6,58.5L263.9,57.4L264.3,56.3L267.4,55.3L268.6,53.3L271.9,52.4L273.4,52.7L274.3,52.0L273.4,49.9L273.3,48.4L274.0,47.6L275.2,47.6L276.8,46.8L276.4,48.0L277.3,48.6L275.5,49.9L275.9,51.2L277.3,51.5L277.3,52.0L279.5,51.3L281.8,52.3L286.7,50.8L289.5,51.4L289.8,50.8L291.8,50.3L291.5,48.1L292.2,47.2L293.5,46.7L294.6,47.8L295.8,47.8L296.2,45.9L295.7,46.0L294.8,45.5L294.7,44.7L298.2,44.1L301.2,44.3L302.8,43.6L301.3,42.9L294.0,43.8L293.2,43.1L291.9,42.6L292.2,41.2L291.5,39.9L292.2,39.1L297.6,36.4L297.4,35.9L295.5,35.2L293.1,35.6L291.7,36.6L291.9,37.4L287.0,39.8L286.0,41.7L288.3,43.5L287.0,45.1L285.6,45.4L285.0,47.7L284.2,49.1L282.5,48.9L281.7,50.0L280.1,50.1L277.4,45.2L276.5,44.3L273.7,46.0L271.9,46.3L269.9,45.6L269.0,40.8L270.3,39.9L274.0,38.8L276.7,37.3L282.7,32.7L288.9,29.9L291.9,29.2L294.2,29.3L296.4,28.2L301.4,27.9L305.8,29.0L304.0,29.3L305.5,30.2L307.0,29.7L309.3,30.6L313.1,30.9L318.4,32.5L319.5,33.2L319.6,34.1L318.0,34.8L315.7,35.2L309.5,34.1L308.5,34.3L310.7,35.3L310.9,37.4L313.8,38.2L314.0,37.5L313.2,36.9L314.0,36.4L317.4,37.3L318.6,36.9L317.7,35.9L320.9,34.5L323.5,35.1L324.3,34.1L323.2,33.3L323.9,32.5L322.8,31.6L326.8,32.0L327.5,32.8L325.8,33.0L325.8,33.8L326.9,34.3L329.1,34.0L329.4,33.1L337.2,31.2L338.3,31.3L336.9,32.1L338.6,32.3L339.6,31.8L342.2,31.7L344.3,31.2L345.9,32.0L347.5,31.1L346.0,30.3L346.8,29.8L350.9,30.2L357.9,32.3L358.9,31.5L357.4,30.5L355.7,30.4L356.2,29.7L355.4,28.2L358.0,26.9L358.9,25.6L359.9,25.3L363.6,25.7L363.9,26.5L362.6,27.6L363.5,28.1L363.9,29.1L363.6,31.0L365.1,31.8L364.5,32.8L361.8,34.8L363.4,35.0L365.5,34.1L365.9,33.4L367.1,32.7L366.3,31.9L366.9,31.0L365.4,30.9L365.0,30.1L366.2,28.7L364.3,27.6L366.8,26.6L366.5,25.6L367.2,25.6L368.0,26.4L367.4,27.7L368.9,28.0L368.3,27.0L370.6,26.4L373.5,26.4L376.1,27.1L374.9,26.0L374.7,24.5L383.6,24.1L382.4,23.4L384.0,22.4L392.1,21.5L392.5,21.1L396.2,21.0L397.3,21.3L400.5,20.6L403.1,20.6L403.4,20.0L404.8,19.4L408.1,18.8L410.5,19.3L408.6,19.6L411.8,19.8L412.1,20.5L417.5,20.2L421.8,21.4L421.4,22.1L415.2,23.7L419.0,24.3L420.2,24.0L420.9,24.9L423.8,24.3L428.3,24.6L428.6,25.2L434.5,25.4L434.6,24.4L439.8,24.6L442.0,25.3L442.7,26.2L441.8,26.8L443.6,27.9L445.8,28.5L447.2,27.0L449.4,27.7L451.8,27.3L454.5,27.7L455.5,27.3L457.8,27.5L456.8,26.2L458.7,25.6L471.3,26.5L472.5,27.4L476.2,28.4L484.6,28.4L485.8,29.0L485.6,30.0L487.3,30.4L497.0,30.2L499.4,31.4L501.1,31.0L500.0,30.1L500.6,29.5L508.0,29.8L514.0,31.1L514.0,36.6L512.2,37.3L510.4,37.1L513.1,39.4L513.3,40.0L512.9,40.4L510.3,40.1L505.2,41.3L501.0,43.1L500.5,43.8L498.5,42.8L494.8,43.9L494.2,43.4L492.8,44.0L491.0,43.8L490.5,44.7L488.8,46.1L488.9,46.6L490.5,46.9L490.3,49.0L489.0,49.0L488.4,50.2L489.0,50.8L486.5,51.5L486.0,53.1L483.9,53.5L483.5,54.9L481.5,56.2L479.6,50.1L480.3,48.1L481.5,47.3L481.5,46.6L483.7,46.3L488.6,43.1L491.1,42.0L492.3,40.0L490.6,40.1L489.7,41.3L486.2,42.8L485.0,41.1L481.4,41.6L477.9,43.9L479.1,44.8L473.8,45.3L473.9,44.3L471.7,44.1L470.0,44.8L465.7,44.5L461.1,44.9L451.2,51.0L453.4,51.2L454.1,52.0L455.4,52.3L456.3,51.6L457.9,51.7L459.9,53.3L459.9,54.5L458.8,55.9L458.1,59.8L456.0,61.8L455.5,62.8L450.8,66.8L449.0,67.7L448.1,67.7L447.2,67.0L444.0,68.9L443.5,69.4L443.6,70.4L440.5,71.9L440.3,72.7L441.7,73.5L443.2,76.1L443.3,77.7L442.7,78.5L439.1,79.5L439.2,77.6L438.6,76.2L439.6,75.9L438.6,74.8L438.0,74.5L437.4,74.9L436.6,74.2L437.3,73.5L437.4,72.2L436.0,71.7L431.5,73.1L432.2,72.5L431.9,71.9L433.0,71.0L432.3,70.3L429.5,71.7L428.6,72.6L427.3,72.7L426.5,73.4L427.3,74.3L428.4,74.5L428.5,75.2L429.6,75.6L431.2,74.6L433.3,75.2L433.5,75.9L431.5,76.3L428.8,78.7L430.3,79.5L430.9,80.9L432.7,83.2L432.6,84.3L431.8,84.7L432.1,85.4L432.9,85.8L432.4,88.1L431.6,88.2L428.1,93.2L424.2,95.7L422.7,95.9L421.8,96.5L421.3,96.0L420.5,96.7L417.1,97.6L416.6,99.1L415.8,99.2L415.5,98.2L415.8,97.6L413.9,97.2L411.4,98.6L410.2,99.9L409.9,100.9L412.3,104.2L414.4,106.2L415.1,108.8L414.9,111.3L409.2,115.6L408.7,114.7L409.1,113.7L408.1,112.9L406.9,112.7L405.6,110.5L404.4,109.9L403.2,109.9L403.4,108.8L402.1,108.8L402.0,110.4L400.8,113.7L400.9,114.7L401.8,114.7L402.6,117.2L406.1,119.9L406.7,120.8L406.9,123.7L407.4,124.1L407.9,125.8L406.9,125.9L403.9,123.7L402.3,120.2L402.1,118.5L399.9,115.9L399.7,116.7L399.4,115.9L400.3,111.6L399.8,110.8L399.9,109.2L399.3,108.5L398.0,103.9L395.5,105.6L393.9,105.1L394.3,103.4L394.1,102.1L393.0,100.5L393.1,100.0L392.3,99.8L391.3,98.7L390.0,95.7L388.7,95.7L388.4,97.0L386.6,96.7L386.4,97.2L383.8,97.5L383.8,98.6L383.1,99.4L381.1,100.3L377.1,103.8L377.1,104.4L374.5,105.3L374.0,106.4L374.4,109.4L373.8,110.7L373.8,113.1L373.1,113.2L372.4,114.2L372.9,114.7L371.6,115.1L370.6,116.4L369.2,115.1L368.0,111.8L366.8,109.8L366.2,107.1L364.9,105.2L363.7,97.7L361.6,98.5L360.7,98.4L358.8,96.7L359.5,96.2L359.1,95.6L356.4,94.1L354.9,92.0L348.1,92.5L342.4,91.6L341.8,89.8L341.1,89.6L338.6,90.5L334.1,88.6L332.2,85.4L331.4,85.6L330.5,85.2L330.0,85.7L329.2,85.6L330.3,88.8L332.2,90.2L332.2,91.3L333.1,92.9L333.4,91.2L333.8,91.0L334.2,91.5L333.9,93.1L334.5,94.0L337.6,93.8L340.9,90.6L341.0,92.7L341.6,93.7L344.2,94.6L345.7,96.4L343.9,99.0L343.0,99.3L342.8,101.1L341.3,101.6L340.8,102.6L339.4,102.9L339.4,103.5L335.3,104.7L335.0,105.8L331.4,107.0L330.2,108.0L325.9,109.0L325.0,109.8L322.9,109.9L321.6,106.3L322.0,105.3L321.7,104.1L319.7,101.5L319.3,100.3L317.7,99.1L316.8,97.8L316.7,96.0L315.9,94.4L314.5,93.6L313.7,91.8L311.2,88.3L310.5,88.3L310.9,86.5L310.9,86.3L310.8,85.9L310.9,86.3L309.5,88.9L308.4,87.8L307.4,85.8L309.7,91.0L312.0,94.1L311.7,95.3L313.6,96.8L314.5,101.5L315.8,102.4L317.0,105.3L322.6,110.3L322.6,110.8L321.8,111.2L323.8,113.0L324.5,113.0L333.6,110.8L333.5,112.7L331.2,118.1L328.8,121.7L327.2,123.6L322.4,127.2L320.2,130.0L318.4,131.2L317.4,133.7L316.9,134.1L316.2,135.9L316.3,136.7L317.2,137.2L316.9,139.5L318.7,142.7L319.1,148.2L318.1,150.1L317.2,151.0L314.4,152.2L310.7,155.3L310.6,156.3L311.8,158.5L311.6,161.4L307.6,163.6L308.1,164.3L307.4,167.2L304.1,171.2L301.5,173.5L298.3,174.7L298.1,175.1L293.6,175.0L289.5,176.3L287.7,175.4L287.1,173.3L287.5,173.0L287.5,171.9L283.3,165.5L282.0,158.6L278.5,152.9L278.3,150.9L279.5,146.6L281.1,144.5L281.2,142.6L280.0,140.4L280.5,139.6L278.7,134.7L274.3,129.2L275.7,123.3L273.9,120.9L270.3,121.6L268.1,118.8L265.8,118.8L263.5,119.3L259.2,121.0L255.5,120.4L250.8,121.5L249.4,120.8L243.9,116.7Z M175.6,112.5L176.7,112.4L176.7,113.4L175.3,113.5L175.6,112.5Z M152.5,101.8L154.3,101.8L155.3,102.6L153.9,102.8L152.3,102.1L152.5,101.8Z M168.1,101.7L170.2,102.1L169.8,102.4L167.9,102.5L168.1,101.7Z M162.9,99.8L166.4,101.5L165.8,102.1L164.1,101.8L163.3,102.1L163.1,101.8L162.0,103.0L161.6,102.3L160.7,102.1L158.5,102.4L157.8,101.9L157.9,101.5L160.2,101.8L160.7,101.5L160.1,100.9L160.1,100.3L159.2,100.1L159.5,99.7L162.9,99.8Z M153.0,92.4L153.4,93.5L153.5,94.3L153.1,94.4L152.2,93.2L152.5,92.3L153.0,92.4Z M154.0,91.4L153.7,90.5L153.1,89.7L154.2,90.4L154.0,91.4Z M172.4,61.7L172.9,62.4L175.2,62.6L174.0,63.2L172.2,62.7L171.9,62.2L172.4,61.7Z M187.1,58.7L186.7,59.7L187.7,59.4L188.3,61.1L187.7,62.3L186.1,62.1L186.5,60.9L186.1,60.7L184.4,62.0L183.6,61.9L184.6,61.3L183.2,60.9L179.0,61.0L178.8,60.5L179.7,60.0L179.1,59.7L180.3,58.8L181.7,56.6L183.8,55.3L184.4,55.4L182.5,57.9L183.4,57.4L184.3,57.7L183.8,58.2L187.1,58.7Z M174.0,58.0L175.5,58.9L173.0,58.4L171.7,57.8L174.0,58.0Z M252.6,50.4L254.1,51.2L253.3,52.2L253.6,53.2L252.5,54.4L250.0,55.3L248.0,55.1L249.2,53.6L248.4,52.2L251.4,50.4L252.6,50.4Z M254.9,49.5L254.2,50.2L254.1,48.8L253.4,48.1L253.9,46.7L255.0,45.5L257.8,45.5L256.3,47.0L259.3,46.8L258.9,48.0L257.6,49.2L259.1,49.3L260.4,51.1L261.4,51.3L262.7,53.5L264.4,53.8L264.2,54.7L263.5,55.1L264.0,55.8L262.8,56.5L258.5,56.9L257.9,56.6L256.9,57.3L255.6,57.1L254.7,57.7L253.9,57.4L256.0,55.9L257.2,55.6L255.0,55.4L254.6,54.8L256.1,54.4L255.3,53.6L255.6,52.7L257.7,52.8L257.9,52.0L256.9,51.1L255.2,50.9L254.9,50.5L255.4,49.9L254.9,49.5Z M231.5,37.4L228.5,36.8L230.9,36.5L230.9,36.1L227.9,35.7L228.9,34.8L231.0,34.6L233.2,35.6L235.3,34.8L237.1,35.2L239.4,34.5L241.7,34.6L241.4,35.5L242.9,36.4L241.1,37.5L235.9,38.7L230.1,38.1L231.5,37.4Z M156.7,33.2L154.2,33.7L153.9,33.0L154.5,32.2L155.7,32.0L156.8,32.4L156.7,33.2Z M166.9,29.4L168.2,30.7L165.7,31.4L171.2,32.6L173.2,33.9L175.4,34.0L175.0,35.0L172.5,36.6L168.6,34.7L166.8,34.8L166.6,35.6L170.6,37.5L171.5,38.8L171.0,39.9L165.7,38.4L169.1,40.4L169.4,40.9L162.6,39.5L160.9,38.8L161.4,38.4L157.2,37.0L157.3,37.5L153.2,37.7L152.0,37.2L152.9,36.2L158.5,36.0L158.0,35.5L158.5,34.8L160.3,33.4L159.4,32.3L154.4,31.1L155.3,30.8L153.8,29.9L151.5,29.4L150.7,29.8L148.2,30.0L137.8,29.0L136.7,28.5L138.1,27.9L136.2,27.9L135.7,26.5L136.8,25.2L138.2,24.6L141.8,24.3L140.8,25.2L141.9,26.1L143.2,24.9L146.8,24.3L149.2,25.8L149.0,26.7L153.0,25.8L158.1,27.1L158.3,27.7L160.9,27.4L162.3,28.3L166.9,29.4Z M230.2,12.3L217.3,12.5L227.2,13.1L229.9,12.7L231.1,13.2L229.6,14.0L239.9,12.9L244.1,13.2L244.9,13.8L238.4,15.1L233.9,15.4L237.2,15.4L234.4,17.3L234.5,18.9L236.1,19.8L231.6,20.3L234.2,21.1L234.6,22.3L233.1,22.4L234.9,23.6L231.8,23.7L233.4,24.3L232.9,24.7L229.0,25.0L230.8,25.9L230.8,26.5L228.0,26.0L227.3,26.3L231.0,27.5L231.5,28.7L229.0,28.9L226.2,27.6L226.7,28.5L225.1,29.3L230.7,29.4L223.2,31.7L217.5,32.2L216.1,32.8L214.1,34.2L211.1,35.2L206.3,36.0L205.1,36.8L205.0,37.8L204.3,38.7L202.1,39.8L202.6,40.9L201.3,43.5L199.3,43.5L197.2,42.4L194.4,42.4L193.1,41.6L192.1,40.3L189.7,38.5L189.0,37.6L188.8,36.4L186.9,35.1L187.4,34.0L186.4,33.5L187.8,31.9L189.9,31.4L190.8,29.7L187.2,30.6L185.4,30.1L185.3,29.2L185.9,28.5L190.1,28.8L186.4,27.4L185.0,27.6L183.8,27.3L185.4,26.0L181.7,23.0L180.0,22.5L180.0,21.9L176.2,21.1L166.1,21.1L162.0,19.8L168.5,19.3L159.4,18.3L159.6,17.8L170.0,16.4L170.5,15.9L166.8,15.4L168.0,14.9L174.9,13.8L174.3,13.1L177.6,12.8L186.2,12.5L187.7,13.0L191.5,12.2L199.7,13.3L196.3,12.5L196.5,11.9L201.2,11.1L206.1,11.1L207.9,10.6L212.9,10.5L224.1,10.7L232.8,11.8L230.2,12.3Z M146.6,11.6L160.0,11.1L175.4,11.9L175.3,12.3L167.3,13.5L170.3,13.5L164.7,14.7L162.3,15.9L154.3,16.5L156.3,16.7L155.3,17.0L156.4,17.7L150.3,19.5L150.5,19.8L152.9,19.8L153.0,20.1L149.2,21.0L136.7,20.5L136.5,19.9L139.1,19.6L138.4,18.5L143.0,19.0L141.1,18.1L138.9,17.9L142.5,17.0L142.9,16.5L140.9,16.0L140.3,15.2L145.2,15.5L147.4,14.9L139.4,14.9L136.9,14.4L134.1,13.4L133.8,12.9L142.3,11.9L145.5,12.4L146.6,11.6Z M279.6,74.2L281.2,74.4L283.7,74.1L283.1,76.3L279.4,74.9L279.6,74.2Z M273.4,70.3L274.9,69.9L275.7,70.9L275.5,72.8L274.9,72.7L274.3,73.1L273.8,72.8L273.4,70.3Z M275.4,68.6L274.9,69.7L274.3,69.4L274.0,68.4L275.1,67.4L275.4,68.6Z M277.5,50.1L277.3,49.5L279.3,49.0L279.8,49.7L278.9,50.9L277.5,50.1Z M286.0,20.1L284.3,20.1L281.3,19.3L282.5,18.8L280.4,18.4L277.7,17.2L276.6,16.1L280.4,15.6L281.2,16.1L283.2,16.1L283.7,15.6L285.8,15.5L292.2,17.1L288.6,17.6L287.9,18.6L286.6,18.9L286.0,20.1Z M307.2,78.5L309.1,78.1L310.4,77.7L309.5,78.3L309.6,78.6L308.2,79.2L307.5,79.0L307.2,78.5Z M295.9,78.1L298.8,78.2L298.6,78.6L296.6,78.7L294.9,78.2L295.2,77.6L295.9,78.1Z M293.5,19.2L291.0,18.9L292.0,18.5L291.1,18.0L294.0,17.8L294.6,18.3L296.6,18.6L293.5,19.2Z M292.7,15.1L294.1,14.7L300.4,15.5L298.3,16.3L294.2,16.4L290.1,16.2L289.9,15.8L287.8,15.8L286.3,15.2L290.6,14.8L292.7,15.1Z M358.5,195.7L360.7,196.3L360.8,196.6L360.4,197.2L358.2,197.3L358.5,195.7Z M331.8,149.2L331.7,151.2L327.9,162.5L325.6,163.4L323.7,162.6L322.6,158.5L322.8,157.5L323.5,157.2L324.1,155.7L323.5,152.0L324.2,150.3L326.8,149.7L328.8,148.0L329.2,147.3L329.0,146.7L329.6,146.9L330.9,144.5L331.7,145.7L332.7,148.9L332.3,150.0L331.8,149.2Z M429.9,140.7L431.0,141.9L428.6,141.0L429.9,140.7Z M427.6,139.3L428.4,139.2L428.8,139.8L425.4,140.2L425.9,139.4L426.7,139.4L427.1,138.9L427.6,139.3Z M422.4,139.9L420.9,139.3L413.6,138.5L411.0,137.9L410.8,137.3L409.5,137.2L410.5,135.9L412.2,135.9L413.9,136.6L414.1,137.1L416.8,137.2L417.1,136.7L419.7,137.3L420.2,138.2L422.3,138.5L424.0,139.3L422.4,139.9Z M408.6,135.8L405.6,133.5L404.0,131.5L402.2,128.5L401.0,127.3L400.0,125.0L395.5,120.6L395.4,119.9L398.5,120.3L402.9,124.7L404.3,124.7L407.4,127.5L406.8,128.6L408.1,129.1L408.8,130.9L409.9,131.0L410.6,131.9L410.1,135.8L408.6,135.8Z M425.2,129.7L424.6,133.2L424.4,132.7L422.8,133.3L422.3,132.5L420.6,132.0L418.9,132.5L418.4,131.8L416.3,131.7L416.1,129.8L415.4,129.4L414.7,128.2L414.5,127.0L414.7,125.7L415.5,124.8L416.6,125.3L417.6,125.0L417.9,123.8L420.2,123.3L425.4,117.9L426.0,117.9L426.8,119.2L428.9,120.0L428.8,120.6L427.8,120.6L428.1,121.3L427.0,121.8L426.2,123.1L427.3,124.4L427.0,125.0L428.6,126.3L426.9,126.5L426.5,127.5L426.5,128.7L425.2,129.7Z M376.5,117.1L376.3,118.5L374.5,119.2L373.8,118.1L373.6,116.1L374.2,113.8L375.2,114.6L376.5,117.1Z M429.6,112.8L426.0,115.9L428.6,113.1L429.3,111.7L429.6,112.8Z M415.3,102.1L414.1,101.7L414.1,100.5L414.8,99.9L417.1,99.5L417.4,100.0L416.5,101.5L415.3,102.1Z M358.4,20.4L348.2,22.2L343.9,23.6L339.6,26.3L339.9,27.4L342.5,28.6L337.1,28.5L336.8,27.9L334.2,27.5L334.0,26.8L335.5,26.5L335.4,25.7L338.2,24.5L336.9,24.4L340.3,23.1L339.9,22.5L347.6,20.8L357.4,19.9L358.4,20.4Z M409.1,18.0L401.2,18.5L403.8,16.7L404.9,16.5L409.5,17.4L409.1,18.0Z M391.6,15.4L389.7,15.1L396.3,13.8L402.3,15.9L401.9,17.2L398.9,17.3L392.6,16.4L391.6,15.4Z M334.1,14.6L328.6,15.6L327.1,15.3L327.9,14.8L324.8,14.8L329.6,14.5L329.9,14.9L332.1,14.3L334.1,14.6Z M505.5,184.9L505.9,186.1L503.8,188.3L504.3,189.0L502.0,189.5L500.9,191.9L499.1,192.9L495.3,192.3L495.1,191.8L495.9,190.8L497.6,189.4L500.7,187.8L502.7,185.7L502.9,184.9L503.9,184.3L504.5,185.5L505.5,184.9Z M466.5,188.6L464.6,185.2L464.6,184.6L466.9,185.2L469.6,184.8L469.7,186.5L469.2,187.0L469.1,188.1L468.6,187.7L467.6,188.7L466.5,188.6Z M505.4,182.9L505.4,182.4L506.4,181.9L506.6,179.9L503.7,175.9L504.2,175.8L506.1,177.0L507.5,179.7L507.5,178.7L508.1,179.1L508.3,180.2L509.5,180.6L511.9,180.4L511.2,182.4L510.1,182.4L509.8,183.4L508.4,185.4L507.3,186.0L506.5,185.4L507.3,184.2L506.9,183.5L505.4,182.9Z M435.1,175.0L429.9,175.2L427.2,176.7L425.3,176.6L423.0,175.5L423.1,174.7L424.0,174.2L424.1,172.7L423.0,169.6L423.1,168.8L420.7,164.2L421.3,164.8L420.8,163.5L421.9,164.4L421.9,163.7L420.8,161.7L421.4,159.9L421.2,159.1L421.8,158.1L421.9,159.1L422.5,158.2L425.4,156.6L426.4,156.6L429.0,155.5L431.2,155.2L433.1,153.1L433.2,151.8L434.2,150.6L434.8,151.8L435.4,151.5L434.9,150.8L435.3,150.2L436.0,150.5L436.1,149.4L438.0,147.5L438.6,147.7L438.6,147.3L439.9,146.9L441.7,148.4L443.5,148.6L443.2,147.8L444.5,146.3L444.3,146.0L444.9,145.2L445.7,144.7L447.6,144.6L447.6,143.8L446.6,143.4L447.3,143.2L449.0,144.1L451.4,144.7L453.1,144.2L453.7,144.9L452.8,146.2L452.3,146.3L452.5,146.8L451.7,148.6L458.3,152.4L459.2,151.9L459.8,150.5L460.4,148.7L460.4,145.0L461.5,142.5L462.9,145.6L463.5,148.0L464.4,147.4L465.5,148.6L465.7,150.4L466.9,154.1L470.4,156.1L470.2,156.5L471.0,157.4L471.5,158.9L472.1,158.6L472.7,159.2L473.0,159.0L473.3,160.4L476.0,163.0L476.3,165.8L477.0,167.0L476.0,171.9L475.4,173.2L474.4,173.9L472.5,177.5L472.0,180.0L471.2,180.5L469.6,180.5L466.8,182.3L464.8,181.4L465.0,180.7L463.1,181.9L458.9,180.8L458.0,180.0L457.4,178.2L456.7,177.6L455.4,177.5L455.8,176.8L455.5,175.7L454.8,176.7L453.6,177.0L455.0,174.7L454.9,173.7L452.9,175.3L452.4,176.4L451.3,175.9L451.3,175.1L449.7,173.6L450.0,173.3L445.9,171.7L443.4,171.8L439.9,172.8L438.6,172.7L435.9,173.7L435.1,175.0Z M491.6,155.7L493.0,156.2L496.0,158.6L495.4,159.0L493.7,158.0L491.6,155.7Z M510.7,151.9L511.7,151.9L512.2,152.3L512.0,153.0L510.3,153.0L510.2,152.4L510.7,151.9Z M514.0,150.8L512.2,151.4L512.0,150.9L514.0,150.1L514.0,150.8Z M496.1,149.8L497.0,150.7L496.5,150.8L496.1,149.8Z M496.0,148.5L496.2,149.6L495.5,149.5L495.3,148.1L496.0,148.5Z M487.8,141.9L489.4,142.8L488.4,142.7L487.8,141.9Z M437.1,139.7L440.3,139.4L437.1,140.8L436.2,141.8L435.0,142.1L435.6,140.6L437.1,139.7Z M487.2,141.4L485.5,141.1L485.6,140.5L487.2,141.4Z M488.1,141.3L486.8,139.2L487.3,139.2L488.4,141.0L488.1,141.3Z M431.0,139.1L432.8,139.4L434.1,138.9L433.9,139.7L431.8,140.1L429.9,139.9L429.9,139.4L431.0,139.1Z M485.5,138.8L485.9,139.6L483.5,138.0L483.7,137.8L485.5,138.8Z M482.6,137.9L481.1,137.1L481.2,136.8L482.6,137.9Z M467.8,137.0L468.1,137.9L469.3,138.9L470.2,140.3L471.0,140.3L471.0,140.9L472.1,141.2L471.6,141.4L473.1,142.0L473.0,142.4L469.1,141.8L467.2,140.1L466.5,138.9L464.6,138.3L462.6,139.1L462.8,140.2L461.7,140.7L459.4,140.4L458.2,139.2L456.8,138.9L456.4,139.3L454.7,139.4L455.3,138.2L456.1,137.8L455.1,135.2L451.2,133.8L449.1,132.6L448.2,133.4L447.9,132.2L446.8,131.5L449.3,131.1L449.2,130.7L447.1,130.7L446.6,129.9L445.3,129.6L444.7,128.9L447.3,128.1L449.6,128.7L450.2,131.5L451.6,132.3L452.8,130.8L454.4,130.0L455.7,130.0L459.4,131.2L464.4,133.0L466.2,134.4L466.4,135.3L468.7,136.1L469.0,136.9L467.8,137.0Z M449.9,137.3L450.3,135.2L450.6,136.3L449.9,137.3Z M478.3,134.8L480.4,136.8L480.2,137.1L479.8,137.3L479.2,136.8L478.3,134.8Z M471.8,135.3L472.2,134.6L472.3,135.3L473.1,135.2L474.3,134.3L474.2,133.4L475.3,133.6L474.8,135.3L472.3,136.4L469.6,135.6L469.8,135.2L471.8,135.3Z M472.9,131.4L473.3,131.1L475.1,132.1L476.2,133.2L476.4,133.9L476.0,134.3L475.4,132.9L472.9,131.4Z M439.8,132.0L440.1,132.4L439.6,132.9L438.7,132.7L438.4,132.0L439.8,132.0Z M441.4,131.6L444.7,131.9L445.2,133.0L444.0,132.4L441.1,132.4L441.4,131.6Z M430.1,128.3L431.3,129.6L432.1,128.9L434.7,128.5L434.6,129.1L434.0,128.9L433.3,129.7L432.1,130.3L433.4,132.1L433.2,132.5L434.4,134.2L434.4,135.1L433.7,135.5L433.1,135.0L433.8,133.8L432.4,134.4L432.1,134.0L432.3,133.5L431.3,132.6L431.4,131.3L430.4,131.7L430.6,135.3L429.7,135.5L429.1,135.1L429.5,133.8L429.3,132.5L428.7,132.5L428.3,131.5L430.0,126.8L431.2,125.8L434.1,126.4L435.7,126.3L437.1,125.3L437.3,125.6L436.2,127.0L435.2,127.3L433.8,127.0L430.3,127.3L430.1,128.3Z M441.3,128.9L440.4,126.2L441.1,124.6L441.2,125.3L442.0,125.4L442.1,127.2L441.4,127.1L441.2,128.0L441.7,128.7L441.3,128.9Z M435.9,119.0L435.5,118.0L435.9,117.3L435.1,116.6L432.9,117.9L432.7,117.5L433.2,116.4L434.9,115.4L435.4,116.1L436.4,115.7L436.7,115.1L437.7,115.0L437.6,113.9L438.7,114.6L439.2,117.5L438.7,118.8L438.2,117.4L437.5,118.1L438.0,119.1L437.6,119.8L435.9,119.0Z M435.6,113.2L434.2,115.0L433.3,114.0L434.1,112.4L434.9,112.3L434.7,113.2L435.7,111.9L435.6,113.2Z M432.8,113.0L432.6,111.0L434.4,111.4L434.3,112.0L432.8,113.0Z M436.0,111.5L436.8,111.6L436.0,110.0L437.3,110.0L438.1,112.1L437.0,111.8L437.4,113.1L436.7,113.4L436.7,112.4L436.2,112.4L436.0,111.5Z M432.1,109.3L431.8,110.5L430.5,108.7L431.7,108.8L432.1,109.3Z M433.8,107.5L435.5,108.3L435.7,110.0L434.1,108.6L433.7,109.1L432.8,108.3L431.6,108.5L430.9,108.2L431.4,107.3L431.0,106.9L430.8,107.4L430.1,106.6L429.8,104.7L430.4,105.2L431.0,101.7L432.7,102.1L433.1,101.7L433.0,102.7L433.5,103.7L433.2,104.8L432.3,105.3L432.1,106.4L432.4,107.5L433.8,107.5Z M432.7,92.6L431.6,95.7L431.0,96.8L430.1,94.6L432.1,92.2L432.7,92.6Z M448.2,81.8L447.3,81.4L447.3,80.8L448.1,79.9L448.9,80.1L449.5,79.5L450.5,79.8L450.7,80.3L449.9,81.1L449.3,80.7L448.6,81.0L448.2,81.8Z M451.2,80.2L451.1,79.2L445.4,80.2L446.8,81.2L445.9,83.6L445.0,84.2L444.3,83.6L444.6,82.4L443.7,81.9L443.2,81.0L444.5,80.6L447.7,78.0L450.5,77.6L451.9,77.9L453.4,75.4L454.3,76.0L457.2,74.1L458.1,72.4L457.8,70.8L458.4,69.9L459.9,69.7L460.7,71.6L460.6,72.7L459.3,74.2L459.4,75.6L458.8,76.7L459.1,77.4L458.4,78.4L456.6,79.1L454.1,79.2L452.1,80.7L451.2,80.2Z M457.7,68.0L458.4,66.9L459.9,66.9L460.8,63.8L463.5,65.8L464.5,66.1L465.4,65.5L465.8,67.0L463.7,67.4L462.5,68.8L460.3,67.8L459.5,69.4L457.9,69.4L457.7,68.0Z M462.9,63.0L461.8,62.2L460.9,63.2L460.7,62.1L461.1,56.3L460.2,54.9L460.4,53.0L461.6,52.3L461.1,51.7L461.7,51.5L462.6,53.8L462.5,55.1L464.5,59.0L462.4,58.6L461.6,60.6L462.9,62.0L462.9,63.0Z M512.2,28.1L514.0,27.5L514.0,28.4L512.5,28.5L512.2,28.1Z M457.8,24.9L460.9,24.2L462.9,24.7L463.0,25.1L457.8,24.9Z M471.4,23.0L466.6,22.4L466.9,21.9L473.0,22.5L471.4,23.0Z M460.1,21.1L465.1,21.8L464.0,22.9L456.5,23.1L453.8,22.2L454.5,21.3L460.1,21.1Z";

// Page 1 only: fine, warm-red drifting particles across the whole hero.
// Keep the original shared ParticleBackground untouched for pages 2–6.
function HomeAmbientParticles({ active }) {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0, height = 0, dpr = 1, particles = [], frame = 0, last = 0;
    let seed = 4819;
    const random = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
    const draw = (time = 0) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      const t = motion.matches ? 0 : time / 1000;
      for (const p of particles) {
        const x = p.x * width + Math.sin(t * p.speed + p.phase) * p.drift;
        const y = p.y * height + Math.cos(t * p.speed * .8 + p.phase) * p.drift;
        // Dim the central foreground area so the portrait and typography stay legible.
        const center = Math.max(0, 1 - Math.abs(x / width - .5) / .28);
        const opacity = p.alpha * (1 - center * .65) * (.72 + .28 * Math.sin(t * .65 + p.phase));
        ctx.fillStyle = `rgba(${p.r},${p.g},${p.b},${opacity})`;
        ctx.beginPath(); ctx.ellipse(x, y, p.size * 1.22, p.size * .75, p.phase, 0, Math.PI * 2); ctx.fill();
      }
    };
    const tick = (time) => {
      if (time - last >= (width < 900 ? 42 : 33)) { draw(time); last = time; }
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame); frame = 0;
      draw(performance.now());
      if (active && !motion.matches && !document.hidden) frame = requestAnimationFrame(tick);
    };
    const resize = () => {
      const home = canvas.parentElement?.querySelector("#home");
      if (home) canvas.style.height = `${home.offsetTop + home.offsetHeight}px`;
      const rect = canvas.getBoundingClientRect();
      width = rect.width; height = rect.height;
      if (!width || !height) return;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
      seed = 4819;
      const count = Math.min(width < 900 ? 480 : 1000, Math.max(130, Math.round(width * height / (width < 900 ? 1450 : 1050))));
      const clusters = Array.from({length: 30}, () => [random(), random()]);
      particles = Array.from({length: count}, (_, i) => {
        const cluster = clusters[i % clusters.length];
        const grouped = i % 3 === 0;
        const x = grouped ? (cluster[0] + (random() - .5) * .15 + 1) % 1 : random();
        const y = grouped ? (cluster[1] + (random() - .5) * .10 + 1) % 1 : random();
        return { x, y, size: .46 + Math.pow(random(), 2.6) * 1.55,
          alpha: .18 + Math.pow(random(), 1.8) * .65, r: 155 + Math.round(random() * 95),
          g: 35 + Math.round(random() * 39), b: 36 + Math.round(random() * 26),
          phase: random() * Math.PI * 2, speed: .09 + random() * .16, drift: 3 + random() * 10 };
      });
      sync();
    };
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    const home = canvas.parentElement?.querySelector("#home");
    const navbar = canvas.parentElement?.querySelector(".navbar");
    if (home) observer?.observe(home);
    if (navbar) observer?.observe(navbar);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener?.("change", sync);
    resize();
    return () => {
      cancelAnimationFrame(frame); observer?.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener?.("change", sync);
    };
  }, [active]);
  return <canvas ref={canvasRef} className="home-ambient-particles" aria-hidden="true" />;
}

// Page 1: a readable personal introduction in the right-side lane.
function HomeIntroduction({ active }) {
  const introRef = useRef(null);
  useEffect(() => {
    const intro = introRef.current;
    const home = intro?.closest('#home');
    const portrait = home?.querySelector('.portrait');
    const title = home?.querySelector('.hero-name');
    const label = home?.querySelector('.hero-meta-r');
    const navigation = document.querySelector('.page-navigation');
    if (!intro || !home || !portrait || !title || !label) return;
    let disposed = false;
    const resize = () => {
      if (disposed) return;
      const h = home.getBoundingClientRect();
      const portraitWidth = Math.min(portrait.clientHeight * .92 * 660 / 760, portrait.clientWidth * .91);
      const gap = 28;
      const left = (home.clientWidth + portraitWidth) / 2 + gap;
      const navVisible = navigation && getComputedStyle(navigation).display !== 'none';
      const right = Math.min(home.clientWidth - 28, navVisible ? navigation.getBoundingClientRect().left - h.left - 24 : home.clientWidth - 28);
      const width = Math.max(0, Math.min(340, right - left));
      intro.style.setProperty('--intro-width', `${width}px`);
      intro.style.setProperty('--intro-left', `${left + Math.max(0, right - left - width) / 2}px`);
      const top = label.offsetTop + label.offsetHeight + gap;
      const bottom = title.offsetTop - gap;
      const height = intro.offsetHeight;
      intro.style.setProperty('--intro-top', `${Math.max(top, bottom - height)}px`);
    };
    resize();
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    [home, portrait, title, label, navigation, intro].filter(Boolean).forEach(el => observer?.observe(el));
    window.addEventListener('resize', resize);
    document.fonts?.ready.then(resize);
    return () => { disposed = true; observer?.disconnect(); window.removeEventListener('resize', resize); };
  }, []);
  return (
    <aside ref={introRef} className="home-introduction" data-active={active ? 'true' : 'false'} aria-labelledby="home-intro-heading">
      <div className="home-intro-label">About me</div>
      <h2 id="home-intro-heading" className="home-intro-heading">
        <span>Think.</span>
        <span>Build.</span>
        <span>Evolve<span className="home-intro-dot">.</span></span>
      </h2>
      <div className="home-intro-rule" aria-hidden="true" />
      <p>Driven by a passion for technology, I focus on building intelligent systems, solving complex problems and continuously evolving as an engineer.</p>
    </aside>
  );
}

function HomeWorldMap({ active }) {
  const mapRef = useRef(null);
  useEffect(() => {
    const map = mapRef.current;
    const home = map?.closest("#home");
    const portrait = home?.querySelector(".portrait");
    const title = home?.querySelector(".hero-name");
    const label = home?.querySelector(".hero-meta-l");
    if (!map || !home || !portrait || !title || !label) return;
    let disposed = false;
    const resize = () => {
      if (disposed) return;
      // Reserve the actual visible portrait silhouette, not its full-width canvas.
      // The particle renderer uses the same source aspect ratio (660 / 760).
      const portraitWidth = Math.min(portrait.clientHeight * .92 * 660 / 760,
        portrait.clientWidth * .91);
      const gap = 28; // includes particle movement and the map's shadow
      const left = Math.max(6, Math.min(home.clientWidth * .004, 12));
      const rightLimit = (home.clientWidth - portraitWidth) / 2 - gap;
      const topLimit = label.offsetTop + label.offsetHeight + 24;
      const bottomLimit = title.offsetTop - gap;
      const availableHeight = Math.max(0, bottomLimit - topLimit);
      const size = Math.max(0, Math.min(home.clientWidth * .46, 820,
        rightLimit - left, availableHeight * 516 / 210));
      const mapHeight = size * 210 / 516;
      map.style.setProperty("--map-width", `${size >= 200 ? size : 0}px`);
      map.style.setProperty("--map-top", `${topLimit + Math.max(0, availableHeight - mapHeight)}px`);
      map.style.setProperty("--map-visibility", size >= 200 ? "visible" : "hidden");
    };
    resize();
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    [home, portrait, title, label].forEach(el => observer?.observe(el));
    window.addEventListener("resize", resize);
    document.fonts?.ready.then(resize);
    return () => { disposed = true; observer?.disconnect(); window.removeEventListener("resize", resize); };
  }, []);
  const origin = [371.2, 96.8]; // India; illustrative location and connection arcs
  const destinations = [[91.2, 74.4], [274.6, 59], [196.2, 148.6], [473.4, 173.8]];
  return (
    <div ref={mapRef} className="home-world-map" data-active={active ? "true" : "false"} aria-hidden="true">
      <svg viewBox="4 4 516 210" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="home-map-metal" x1="0" y1="0" x2="1" y2=".68">
            <stop offset="0" stopColor="#383c41" />
            <stop offset=".22" stopColor="#777b81" />
            <stop offset=".37" stopColor="#b3b5b7" />
            <stop offset=".51" stopColor="#62666b" />
            <stop offset=".72" stopColor="#a2a5a8" />
            <stop offset="1" stopColor="#4b5056" />
          </linearGradient>
          <linearGradient id="home-map-edge" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#d0d1d2" stopOpacity=".8" />
            <stop offset="1" stopColor="#373a40" />
          </linearGradient>
          <pattern id="home-map-brush" width="3" height="3" patternUnits="userSpaceOnUse">
            <path d="M0 .6H3M0 2H3" stroke="#fff" strokeWidth=".35" opacity=".12" />
          </pattern>
          <radialGradient id="home-map-pin-light">
            <stop stopColor="#e92636" stopOpacity=".58" />
            <stop offset="1" stopColor="#e92636" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path d={HOME_WORLD_LAND} transform="translate(0 2.6)" fill="#090a0b" stroke="#2f3235" strokeWidth="1.3" />
        <path d={HOME_WORLD_LAND} fill="url(#home-map-metal)" stroke="url(#home-map-edge)" strokeWidth=".52" strokeLinejoin="round" />
        <path d={HOME_WORLD_LAND} fill="url(#home-map-brush)" />
        {destinations.map(([x,y], i) => (
          <g key={i}>
            <path className="home-map-route" d={`M${origin[0]},${origin[1]} Q${(origin[0]+x)/2},${Math.min(origin[1],y)-Math.min(57,Math.abs(origin[0]-x)*.22)} ${x},${y}`} fill="none" stroke="#dedde0" strokeOpacity=".42" strokeWidth=".8" strokeDasharray="1.5 4" style={{animationDelay: `${-i*1.7}s`}} />
            <circle cx={x} cy={y} r="2" fill="#e4e4e4" opacity=".83" />
          </g>
        ))}
        <circle cx={origin[0]} cy={origin[1]} r="14" fill="url(#home-map-pin-light)" />
        <circle className="home-map-pulse" cx={origin[0]} cy={origin[1]} r="7" fill="none" stroke="#e83b47" strokeWidth="1" />
        <circle cx={origin[0]} cy={origin[1]} r="3.3" fill="#eb3442" stroke="#ffb7bc" strokeWidth=".8" />
      </svg>
    </div>
  );
}

function MonoPortraitParticles({ src, active }) {
  const canvasRef = useRef(null);
  const pointerRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const parent = canvas.parentElement;
    const home = canvas.closest("#home");
    const photo = new Image();
    const sample = document.createElement("canvas");
    const sampleCtx = sample.getContext("2d", { willReadFrequently: true });
    if (!sampleCtx) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let points = [], width = 0, height = 0, dpr = 1, frame = 0, disposed = false;
    let pointer = null, strength = 0, lastPointer = null;
    const draw = () => {
      frame = 0;
      if (disposed) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      strength += ((pointer ? 1 : 0) - strength) * .19;
      if (pointer) lastPointer = pointer;
      const p = lastPointer;
      for (const dot of points) {
        let x = dot.x, y = dot.y;
        if (p && strength > .015) {
          const dx = x-p.x, dy = y-p.y, dist = Math.hypot(dx,dy);
          if (dist > .01 && dist < 64) {
            const shift = 10 * Math.pow(1-dist/64, 1.4) * strength;
            x += dx/dist*shift; y += dy/dist*shift;
          }
        }
        ctx.fillStyle = dot.color;
        ctx.beginPath(); ctx.arc(x,y,dot.radius,0,Math.PI*2); ctx.fill();
      }
      if (Math.abs((pointer ? 1 : 0)-strength) > .018) frame = requestAnimationFrame(draw);
    };
    const requestDraw = () => { if (!frame && !disposed) frame = requestAnimationFrame(draw); };
    const rebuild = () => {
      if (disposed || !photo.naturalWidth) return;
      const rect = parent.getBoundingClientRect();
      width = rect.width; height = rect.height;
      if (!width || !height) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width*dpr); canvas.height = Math.round(height*dpr);
      // Keep the same centred silhouette and original hero proportions on every screen.
      const drawHeight = Math.min(height*.92, width*.91*photo.naturalHeight/photo.naturalWidth);
      const drawWidth = drawHeight*photo.naturalWidth/photo.naturalHeight;
      const offsetX = (width-drawWidth)/2, offsetY = height*.035;
      const step = width < 760 ? 2.35 : 3;
      const cols = Math.max(1,Math.round(drawWidth/step)), rows = Math.max(1,Math.round(drawHeight/step));
      sample.width = cols; sample.height = rows;
      sampleCtx.clearRect(0,0,cols,rows); sampleCtx.drawImage(photo,0,0,cols,rows);
      const pixels = sampleCtx.getImageData(0,0,cols,rows).data;
      points = [];
      for (let row=0; row<rows; row++) for (let col=0; col<cols; col++) {
        const k = (row*cols+col)*4, alpha = pixels[k+3]/255;
        if (alpha < .15) continue;
        const v = row/Math.max(1,rows-1), u = col/Math.max(1,cols-1);
        const bottomFade = 1-.82*Math.max(0,(v-.88)/.12);
        const shoulderFade = v>.68 ? Math.min(1,u/.035,(1-u)/.035) : 1;
        const opacity = alpha*bottomFade*Math.max(0,shoulderFade);
        if (opacity < .06) continue;
        const r = pixels[k], g = pixels[k+1], b = pixels[k+2];
        const luminance = (.2126*r+.7152*g+.0722*b)/255;
        points.push({x:offsetX+(col+.5)*drawWidth/cols, y:offsetY+(row+.5)*drawHeight/rows,
          radius:step*(.38+.10*luminance), color:`rgba(${Math.round(luminance*255)},${Math.round(luminance*255)},${Math.round(luminance*255)},${opacity.toFixed(3)})`});
      }
      requestDraw();
    };
    const move = (event) => {
      if (!pointerRef.current || reduceMotion.matches || event.pointerType === "touch") return;
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX-rect.left, y = event.clientY-rect.top;
      pointer = x>=0 && x<=width && y>=0 && y<=height ? {x,y} : null;
      requestDraw();
    };
    const leave = () => { pointer=null; requestDraw(); };
    photo.onload = rebuild; photo.src = src;
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(rebuild) : null;
    observer?.observe(parent);
    window.addEventListener("resize",rebuild);
    home?.addEventListener("pointermove",move,{passive:true});
    home?.addEventListener("pointerleave",leave);
    return () => {
      disposed=true; photo.onload=null; observer?.disconnect();
      cancelAnimationFrame(frame); window.removeEventListener("resize",rebuild);
      home?.removeEventListener("pointermove",move); home?.removeEventListener("pointerleave",leave);
    };
  },[src]);
  // Keep the canvas event-driven, with no running animation on other pages.
  useEffect(() => { pointerRef.current = active; },[active]);
  return <div className="portrait home-mono-portrait"><div className="portrait-box"><canvas ref={canvasRef} role="img" aria-label="Black-and-white particle portrait of Preetham B." /></div></div>;
}

/* Page 6 — interactive source-code finale. */
const FINALE_CODE = [
  "// Stay curious",
  "",
  "while (true) {",
  "    learn();",
  "    experiment();",
  "    fail();",
  "    improve();",
  "    build();",
  "}",
].join("\n");

const FINALE_OUTPUT = [
  "> Initializing developer.exe...",
  "> Curiosity       [ACTIVE]",
  "> Creativity      [ENABLED]",
  "> Learning        [CONTINUOUS]",
  "> Building        [IN PROGRESS]",
  "> Process running indefinitely.",
];

function highlightFinaleCode(line) {
  if (line.startsWith("//")) return <span className="dt-comment">{line}</span>;
  return line.split(/(\bwhile\b|\btrue\b|\b\w+(?=\())/g).map((part, index) => (
    <span key={index} className={part === "while" ? "dt-keyword" :
      part === "true" ? "dt-boolean" : /^\w+$/.test(part) ? "dt-function" : undefined}>
      {part}
    </span>
  ));
}

function DeveloperTerminal({ active }) {
  const reduceMotion = useReducedMotion();
  const [typedCount, setTypedCount] = useState(0);
  const [outputCount, setOutputCount] = useState(0);
  const [running, setRunning] = useState(false);
  const outputRef = useRef(null);
  const complete = typedCount >= FINALE_CODE.length;
  const visibleLines = FINALE_CODE.slice(0, reduceMotion ? FINALE_CODE.length : typedCount).split("\n");

  useEffect(() => {
    if (!active || complete) return;
    if (reduceMotion) {
      setTypedCount(FINALE_CODE.length);
      return;
    }
    const timer = window.setInterval(() => {
      setTypedCount(count => Math.min(count + 1, FINALE_CODE.length));
    }, 18);
    return () => window.clearInterval(timer);
  }, [active, complete, reduceMotion]);

  useEffect(() => {
    if (!running || !active) return;
    const timer = window.setTimeout(() => {
      const next = outputCount + 1;
      setOutputCount(next);
      if (next >= FINALE_OUTPUT.length) setRunning(false);
    }, 240);
    return () => window.clearTimeout(timer);
  }, [running, outputCount, active]);

  useEffect(() => {
    if (outputRef.current) outputRef.current.scrollTop = outputRef.current.scrollHeight;
  }, [outputCount]);

  function runCode() {
    setTypedCount(FINALE_CODE.length);
    // This is a simulated terminal, not an actual infinite JavaScript loop.
    setOutputCount(reduceMotion ? FINALE_OUTPUT.length : 0);
    setRunning(!reduceMotion);
  }

  return (
    <div className="dt-shell">
      <div className="dt-content">
        <div className={`dt-window ${running ? "dt-running" : ""}`}>
          <div className="dt-toolbar">
            <div className="dt-dots" aria-hidden="true"><i /><i /><i /></div>
            <span className="dt-filename">life.js</span>
            <span className="dt-language">JS</span>
          </div>

          <div className="dt-editor">
            <div className="dt-code" aria-label="Stay curious source code">
              {FINALE_CODE.split("\n").map((_, index) => (
                <div className="dt-line" key={index}>
                  <span className="dt-line-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <code>
                    {highlightFinaleCode(visibleLines[index] || "")}
                    {!complete && !reduceMotion && index === visibleLines.length - 1 && <span className="dt-cursor" aria-hidden="true" />}
                  </code>
                </div>
              ))}
            </div>
            <div className="dt-actions">
              <button type="button" className="dt-run" onClick={runCode} disabled={running}>
                {running ? "Executing..." : "▶ Run code"}
              </button>
            </div>
          </div>

          <div className="dt-output">
            <div className="dt-output-header">
              <span>TERMINAL / OUTPUT</span>
              <span>{running ? "RUNNING" : outputCount ? "COMPLETE" : "READY"}</span>
            </div>
            <div className="dt-output-body" ref={outputRef} role="log" aria-live="polite">
              {outputCount === 0 ? (
                <p className="dt-placeholder">{running ? "Executing..." : "Ready to execute."} <span className="dt-cursor" aria-hidden="true" /></p>
              ) : (
                FINALE_OUTPUT.slice(0, outputCount).map((line, index) => (
                  <p key={index} className={index === FINALE_OUTPUT.length - 1 ? "dt-output-final" : undefined}>{line}</p>
                ))
              )}
            </div>
          </div>
          <div className="dt-statusbar"><span>● JavaScript</span><span>UTF-8 · LF · life.js</span></div>
        </div>
        <div className="dt-ending">
          <h3>Think different<span>.</span></h3>
        </div>

      </div>


    </div>
  );
}

function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const activePage = useActivePage();
  const [ringRef, ringIn] = useInView(0.4);

  // Preserve section geometry for scroll navigation, but prevent inactive
  // sections from receiving keyboard focus or interaction.
  useEffect(() => {
    const sections = pages.map(([id]) => document.getElementById(id)).filter(Boolean);
    sections.forEach(section => { section.inert = section.id !== activePage; });
    return () => { sections.forEach(section => { section.inert = false; }); };
  }, [activePage]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") { setSelectedProject(null); setMenuOpen(false); }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <div className="app" data-active-page={activePage}>
      {/* Animated particle background */}
      <ParticleBackground />
      <HomeAmbientParticles active={activePage === "home"} />
      <ScrollProgress />
      <PageNavigation active={activePage} />
      <ScrollRunner />

      {/* NAVBAR */}
      <nav className="navbar" data-home={activePage === "home" ? "true" : "false"} aria-label="Main navigation">
        <div className="nav-container">
          <a href="#home" className="logo" aria-label="Preetham B, home" onClick={() => setMenuOpen(false)}>Preetham B</a>
          <div id="main-nav-links" className={`nav-links ${menuOpen ? "active" : ""}`}
            style={{ "--active-tab": Math.max(0, pages.findIndex(([id]) => id === activePage)) }}>
            <span className="nav-active-pill" aria-hidden="true" />
            {pages.map(([id, label]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}
                className={activePage === id ? "is-current" : ""}
                aria-current={activePage === id ? "location" : undefined}>{label}</a>
            ))}
          </div>
          <button className="menu-btn" aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-controls="main-nav-links" aria-expanded={menuOpen}
            onClick={() => setMenuOpen(open => !open)}>
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" data-page-visible={activePage === "home"} className="hero">
        <HomeWorldMap active={activePage === "home"} />
        <HomeIntroduction active={activePage === "home"} />
        <MonoPortraitParticles src={me} active={activePage === "home"} />

        <div className="hero-meta hero-meta-l">Full Stack AI Engineer</div>
        <div className="hero-meta hero-meta-r"><i /> Open to work</div>

        <h1 className="hero-name">
          Preetham <em>B</em><span className="dot">.</span>
        </h1>
      </section>

      {/* SKILLS */}
      <section id="skills" data-page-visible={activePage === "skills"} className="skills-section" data-slide="left">
        <Snow />
        <h2 className="section-title cinematic-title"><span>Skills &amp; Technologies</span></h2>
        <div className="scene-content">
        <SkillsExplorer />
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" data-page-visible={activePage === "projects"} data-slide="right">
        <h2 className="section-title cinematic-title"><span>Featured Projects</span></h2>
        <div className="scene-content">

        <div className="projects-grid">
          {projects.map((project, i) => (
            <Reveal
              key={project.id}
              delay={i * 180}
              className="glass-card project-card"
              onClick={() => setSelectedProject(project)}
            >
              <img src={project.image} alt={`${project.name} illustrated interface preview`} />
              <h3>{project.name}</h3>
              <p>{project.short}</p>
              <div className="tech-tags project-tech-tags">
                {project.tech.map(tech => <span className="tag" key={tech}>{tech}</span>)}
              </div>
              <button type="button" className="view-btn" aria-label={`View ${project.name}`}>
                View Details
              </button>
            </Reveal>
          ))}
        </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" data-page-visible={activePage === "education"} data-slide="left">
        <EducationStaircase />
        <h2 className="section-title cinematic-title"><span>Education</span></h2>
        <div className="scene-content">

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
        <GraduationCapDisplay active={activePage === "education"} />
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section id="achievements" data-page-visible={activePage === "achievements"} data-slide="right">
        <HackathonWorkstation />
        <h2 className="section-title cinematic-title"><span>Achievements</span></h2>
        <div className="scene-content">

        <div className="achievements-grid">
          <Reveal className="glass-card milestone-card" delay={0}>
            <div className="milestone-metric">
              <span className="milestone-icon"><FaUsers aria-hidden="true" /></span>
              <strong>Team Lead</strong>
            </div>
            <h3>Youth for Seva</h3>
            <span className="milestone-meta">Chiguru 2024</span>
            <p>Volunteering &amp; Leadership</p>
          </Reveal>
          <Reveal className="glass-card milestone-card" delay={110}>
            <div className="milestone-metric">
              <span className="milestone-icon"><FaMedal aria-hidden="true" /></span>
              <strong>3rd Place</strong>
            </div>
            <h3>HaccVerse'25</h3>
            <span className="milestone-meta">REVA University · March 2025</span>
            <p>Secured third place in the Open Innovation category of a 24-hour hackathon.</p>
          </Reveal>
          <Reveal className="glass-card milestone-card" delay={220}>
            <div className="milestone-metric">
              <span className="milestone-icon"><FaTrophy aria-hidden="true" /></span>
              <strong>Top 60</strong>
            </div>
            <h3>Hackfest'25 Finalist</h3>
            <span className="milestone-meta">NMAMIT, Nitte · April 2025</span>
            <p>Selected as a finalist among 600+ teams in a 36-hour national-level hackathon.</p>
          </Reveal>
          <AchievementEnergyTrail active={activePage === "achievements"} />
        </div>
        </div>
      </section>

      {/* FINALE */}
      <section id="contact" data-page-visible={activePage === "contact"} className="developer-terminal" aria-label="Developer terminal finale">
        <ContactFinale />
        <DeveloperTerminal active={activePage === "contact"} />
        <a href="#home" className="dt-back-top">Back to top <span aria-hidden="true">↑</span></a>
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
