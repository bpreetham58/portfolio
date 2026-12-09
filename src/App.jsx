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

/* ---------- single runner: seated exit, run, seated entry ---------- */
function RunnerCar({ foreground = false, idPrefix = "sport" }) {
  return (
    <div className={`journey-car ${foreground ? "journey-car-front" : "journey-car-back"}`}>
      <svg viewBox="0 0 144 76" xmlns="http://www.w3.org/2000/svg" fill="none">
        {foreground ? (
          <>
            <path d="M48 56H90L94 62H45Z" fill="#111216" stroke="#717782" strokeWidth=".8" />
            <g transform="translate(89 20)">
              <g className="journey-door">
                <path d="M0 0H-24Q-31 3-40 20V35L-34 39H0Z" fill={`url(#${idPrefix}-door)`} stroke="#a9afb9" strokeWidth="1" />
                <path d="M-3 3H-23Q-29 5-35 18H-3Z" fill="#202c37" stroke="#657987" strokeWidth=".7" />
                <path d="M-32 5L-9 16H-16L-35 8Z" fill="#dce9f4" opacity=".26" />
                <path d="M-39 30L0 26V29L-39 33Z" fill="#e22c37" />
                <path d="M-9 22h6" stroke="#d8dde5" strokeWidth="1.3" strokeLinecap="round" />
              </g>
            </g>
            <defs><linearGradient id={`${idPrefix}-door`} x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#666e7a"/><stop offset=".55" stopColor="#333943"/><stop offset="1" stopColor="#101217"/></linearGradient></defs>
          </>
        ) : (
          <>
            <defs>
              <linearGradient id={`${idPrefix}-paint`} x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#a8b0bc"/><stop offset=".3" stopColor="#545d69"/><stop offset=".58" stopColor="#282e37"/><stop offset="1" stopColor="#101217"/></linearGradient>
              <linearGradient id={`${idPrefix}-glass`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#7490a0"/><stop offset=".45" stopColor="#273642"/><stop offset="1" stopColor="#13191f"/></linearGradient>
            </defs>
            <ellipse cx="73" cy="69" rx="65" ry="4" fill="#000" opacity=".5" />
            {/* Compact mid-engine coupe: low nose, sculpted fenders, ducktail. */}
            <path d="M4 51Q6 44 18 40L35 34L48 19Q57 13 68 13H83Q95 13 106 29L117 35L130 36L139 31L137 43Q141 46 140 56L134 62H9L4 58Z" fill={`url(#${idPrefix}-paint)`} stroke="#c2c9d2" strokeWidth="1" />
            <path d="M38 34L50 21Q58 16 68 16H83Q95 17 104 30L108 34Z" fill={`url(#${idPrefix}-glass)`} stroke="#9ba7b4" strokeWidth=".8" />
            <path d="M43 32L55 19L63 17L56 32Z" fill="#a5b8c9" opacity=".4" />
            <path d="M91 18L104 31H97Z" fill="#7894a5" opacity=".55" />
            <path d="M5 47Q25 37 48 36M93 37Q116 32 135 39" stroke="#aeb6c1" strokeWidth="1.1" />
            <path d="M111 35L139 31L138 34L113 38Z" fill="#171a20" stroke="#939ba7" strokeWidth=".7" />
            {/* Openable door reveals the seat behind the same runner. */}
            <path d="M89 20H63Q55 22 49 40V57H89Z" fill="#101217" stroke="#87909a" strokeWidth=".9" />
            <path d="M83 27Q77 25 76 33V46H62Q58 46 58 50V55H84Z" fill="#414751" stroke="#a0a8b2" strokeWidth=".8" />
            <path d="M80 30V45M79 48H62" stroke="#d71921" strokeWidth="1.3" />
            <path d="M55 39l6-8m-7 4 8 4" stroke="#aaa" strokeWidth="1.7" strokeLinecap="round" />
            <path d="M4 54H15L18 60H46L48 57H90L94 60H129L136 54H140V61L132 64H4L2 61Z" fill="#111216" stroke="#666d78" strokeWidth=".7" />
            <path d="M5 59H15M46 60H93M130 60H140" stroke="#e22c37" strokeWidth="1.7" />
            <path d="M7 45L20 41L17 45L7 48Z" fill="#f5fcff" stroke="#b9e3ff" strokeWidth=".7" />
            <path d="M132 40L139 41V44L132 43Z" fill="#ff3448" />
            <path d="M95 47L108 43L105 53H95Z" fill="#0e1116" stroke="#7c8694" strokeWidth=".6" />
            {[28,116].map(x => (
              <g key={x} transform={`translate(${x} 57)`}>
                {x === 28 && <ellipse className="front-tire-tread" cx="-2" cy="0" rx="11" ry="13.3" fill="#111419" stroke="#777e88" strokeWidth=".8" />}
                <g className={x === 28 ? "front-wheel-steer" : undefined}>
                  <circle r="13.3" fill="#0d0f13" stroke="#777e88" strokeWidth=".8" />
                  <circle r="9.3" fill="#232831" stroke="#bdc5d1" strokeWidth=".8" />
                  <path d="M4 -5Q7 -2 5 2" stroke="#e22c37" strokeWidth="2.6" strokeLinecap="round" />
                  <g className="race-wheel-spokes">
                    {Array.from({ length: 5 }, (_, i) => <path key={i} d="M0 -2L-1.8 -8M0 -2L2 -8" stroke="#bdc5d1" strokeWidth="1.1" strokeLinecap="round" transform={`rotate(${i * 72})`} />)}
                    <circle r="2.4" fill="#161a20" stroke="#dce0e4" strokeWidth=".8" />
                  </g>
                </g>
              </g>
            ))}
          </>
        )}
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
    const titles = sections.map(s => s.querySelector('.cinematic-title'));
    const bodies = sections.map(s => s.querySelector('.scene-content'));
    const lengths = [0, 5550, 3500, 4700, 3400, 0];
    const effects = ['', 'crash', 'hammer', 'knowledge', 'victory'];
    let raf = 0, settleTimer = 0, active = 0, phase = null, current = null;
    let queued = null, gesture = null, lastWheel = -Infinity, disposed = false;
    const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
    const mix = (a, b, t) => a + (b - a) * t;
    const ease = t => { t = clamp(t); return t * t * (3 - 2 * t); };
    const part = (t, a, b) => ease((t - a) / (b - a));
    const blend = (a, b, t) => a.map((v, i) => mix(v, b[i], t));
    const neutral = [9, -9, 0, 0, 12, -8, 0];
    const seated = [-82, -92, 93, 87, -20, -53, 12];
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
      if (stage === 'pending') delete sections[i].dataset.stuntReveal;
      if (stage === 'revealing') sections[i].dataset.stuntReveal = 'true';
      bodies[i].inert = stage !== 'ready';
    };
    const clearEffect = i => { if (titles[i]) delete titles[i].dataset.impact; };
    const impact = i => { if (titles[i] && !titles[i].dataset.impact) titles[i].dataset.impact = effects[i]; };
    const schedule = () => { if (!raf && !disposed) raf = requestAnimationFrame(frame); };
    const lock = on => { root.classList.toggle('cinematic-busy', on); };
    const resetFx = () => { track.dataset.fx = 'none'; track.dataset.prop = 'none'; track.dataset.medalFlight = 'false'; track.dataset.drifting = 'false'; track.dataset.hologram = 'false'; track.dataset.knowledge = 'false'; track.dataset.victory = 'false'; };
    const hide = () => { track.dataset.active = 'false'; track.dataset.wearingMedal = 'false'; runner.dataset.running = 'false'; resetFx(); };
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
        const elbow = {x:mix(shoulder.x,grip.x,.48)+bend, y:mix(shoulder.y,grip.y,.48)+5};
        return `M${shoulder.x} ${shoulder.y}L${elbow.x} ${elbow.y}L${grip.x} ${grip.y}`;
      };
      for (const [name, shoulder, grip, bend] of [['back',{x:25,y:20},back,-4],['front',{x:35,y:21},front,5]]) {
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
      const hand = rotatePoint(rotatePoint({x:48,y:36},{x:30,y:22},v.angles[5]),{x:28,y:34},v.angles[6]);
      const origin = {x:v.x+g.size*(v.direction<0?64-hand.x:hand.x)/64,y:v.y+g.size*hand.y/64};
      const hub = holo.querySelector('.holo-hub');
      hub.setAttribute('transform',`translate(${origin.x} ${origin.y-27}) scale(${part(age,0,.22)})`);
      if (!phase.holoTargets) phase.holoTargets = [...sections[1].querySelectorAll('.skill-card')].map(card => {
        const r=card.getBoundingClientRect(), transform=getComputedStyle(card).transform;
        const m=transform==='none' ? {m41:0,m42:0} : new DOMMatrixReadOnly(transform);
        return {x:r.left+r.width/2-m.m41,y:r.top+r.height/2-m.m42};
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
    // The seated pose reuses the same formal shirt, face and hair SVG rig.
    const knowledgeFx = track.querySelector('.scene-knowledge');
    const books = [...knowledgeFx.querySelectorAll('.knowledge-book')];
    const victoryFx = track.querySelector('.scene-victory');
    const knowledgeFrame = (v, g, t, elapsed) => {
      const age = (elapsed - 1060) / 2310;
      track.dataset.knowledge = String(age >= 0 && age < 1);
      knowledgeFx.setAttribute('viewBox', `0 0 ${g.w} ${g.h}`);
      knowledgeFx.style.opacity = String(part(age,0,.15)*(1-part(age,.84,1)));
      const x = v.x + g.size*.53, y = v.y + g.size*.40;
      const rx = Math.min(g.size*.94, (g.w-45)/2), ry = g.size*.34;
      const ring = knowledgeFx.querySelector('.knowledge-ring');
      ring.setAttribute('transform', `translate(${x} ${v.y+g.size*.74}) scale(${g.size/108})`);
      const converge = part(age,.66,.88);
      books.forEach((book,j) => {
        const a = age*Math.PI*3.1 + j*Math.PI*2/3;
        const bx = mix(x+Math.cos(a)*rx,t.x+(j-1)*20,converge);
        const by = mix(y+Math.sin(a)*ry,t.y,converge);
        book.setAttribute('transform',`translate(${bx} ${by}) rotate(${Math.sin(a)*12*(1-converge)}) scale(${mix(.72,1.04,(Math.sin(a)+1)/2)*(1-.7*converge)*(g.size/108)})`);
      });
      knowledgeFx.querySelector('.knowledge-stream').setAttribute('d',`M${x} ${y} Q${x+g.size*.35} ${(y+t.y)/2} ${t.x} ${t.y}`);
      knowledgeFx.querySelector('.knowledge-stream').style.opacity = String(part(age,.57,.72)*(1-part(age,.84,1)));
    };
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
      ['back-leg','front-leg','back-knee','front-knee','back-arm','front-arm','torso'].forEach((k, i) => runner.style.setProperty(`--pose-${k}`, `${v.angles[i]}deg`));
      if (v.prop === 'hammer') drawHammer(v.hammer || hammerRest);
      track.dataset.prop = v.prop; track.dataset.wearingMedal = String(active === 4 && phase?.kind !== 'scroll' && v.medal); track.dataset.drifting = String(!!v.drifting);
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
        const middleX = clamp(Math.max(g.w * .50, end.x + Math.min(g.w * .10, 80)), halfW, g.w - halfW - 8);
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
            v.carOpacity = 1-depart; v.carX = cx+g.cw*depart; v.carY=cy; v.wheel-=500*depart;
            if(elapsed<3940) travel(v,from,center,(elapsed-3260)/680);
            else if(elapsed<4780) {
              v.x=center.x; v.y=center.y; v.direction=-1; v.prop='holo';
              v.angles=[...neutral]; v.angles[5]=mix(-8,-95,part(elapsed,3940,4120));
              holoFrame(v,g,(elapsed-4020)/760);
              if(elapsed>=4580 && sections[1].dataset.sceneStage==='playing') setStage(1,'revealing');
            } else {
              if(sections[1].dataset.sceneStage==='playing') setStage(1,'revealing');
              travel(v,center,g.park,(elapsed-4780)/680);
            }
          }
        }
      } else if (i === 3) {
        // Page 4: sit on the floor, meditate, and send the books' energy into the heading.
        const at={x:clamp(g.w*.5-g.size*.5,0,g.w-g.size), y:clamp(Math.max(t.y+g.size*.65,g.h*.48),g.nav+8,g.h-g.size-15)};
        if(elapsed<700) travel(v,phase.from||g.park,at,elapsed/700);
        else if(elapsed<1060) {
          const k=part(elapsed,700,1060); v.x=at.x;v.y=at.y+g.size*.18*k;v.angles=blend(neutral,crouch,k);
        } else if(elapsed<3370) {
          v.x=at.x;v.y=at.y+g.size*.18;v.prop='meditate';v.angles=[...neutral];
          knowledgeFrame(v,g,t,elapsed);
          if(elapsed>=2720) impact(i);
        } else if(elapsed<3650) {
          const k=part(elapsed,3370,3650);v.x=at.x;v.y=at.y+g.size*.18*(1-k);v.angles=blend(crouch,neutral,k);
          impact(i);
        } else {
          travel(v,at,g.park,(elapsed-3650)/540);impact(i);
          if(elapsed>=4190 && sections[3].dataset.sceneStage==='playing') setStage(3,'revealing');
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
            v.angles[5]=mix(neutral[5],-110,cheer);
            if(elapsed>=2340) travel(v,at,g.park,(elapsed-2340)/650);
            if(elapsed>=2480 && sections[4].dataset.sceneStage==='playing') setStage(4,'revealing');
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
      if (active === 0 || active === 5 || reduced.matches) hide();
      else { const g=geometry(), v=base(g); if(active===2){v.prop='hammer';v.hammer=hammerRest;} draw(v,g); }
      if (queued !== null) { const n = queued; queued = null; go(n); }
    };
    const go = next => {
      next = clamp(next, 0, 5);
      if (phase || next === active) return;
      clearTimeout(settleTimer);
      if (reduced.matches) { active = next; scroll(topOf(next)); setStage(next, 'ready'); hide(); return; }
      startScroll(next, performance.now());
    };
    function frame(now) {
      raf = 0;
      if (disposed || reduced.matches) return;
      const g = geometry();
      if (!phase) { if (active > 0 && active < 5) {const v=base(g);if(active===2){v.prop='hammer';v.hammer=hammerRest;}draw(v,g);} else hide(); return; }
      const elapsed = now - phase.start;
      if (phase.kind === 'scroll') {
        const q = clamp(elapsed / 380); scroll(mix(phase.y, topOf(phase.next), ease(q)));
        if (active > 0 && active < 5 && phase.next > 0 && phase.next < 5) {
          const v = base(g); travel(v, phase.from || g.park, {x: g.park.x - 35 * Math.sin(q * Math.PI), y: g.park.y}, q); draw(v, g);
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
      if (reduced.matches || modal() || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (phase) { e.preventDefault(); return; }
      const n = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1);
      if (Math.abs(n) < 2) return;
      if (performance.now() - lastWheel < 170) { e.preventDefault(); return; }
      if (move(Math.sign(n), Math.abs(n))) { e.preventDefault(); lastWheel = performance.now(); }
    };
    const touchStart = e => { if (e.touches.length === 1) gesture = {x: e.touches[0].clientX, y: e.touches[0].clientY, edge: false, dir: 0}; };
    const touchMove = e => {
      if (reduced.matches || modal() || e.touches.length !== 1 || !gesture) return;
      if (phase) { if(e.cancelable) e.preventDefault(); return; }
      const d = gesture.y - e.touches[0].clientY, x = gesture.x - e.touches[0].clientX;
      if (Math.abs(d) < 9 || Math.abs(d) < Math.abs(x)) return;
      const dir = Math.sign(d), edge = dir > 0 ? bottomOf(active) : topOf(active);
      if ((edge - window.scrollY) * dir <= 3 && !(dir > 0 && active === 5) && !(dir < 0 && active === 0)) {
        gesture.edge = true; gesture.dir = dir; if (e.cancelable) e.preventDefault();
      }
    };
    const touchEnd = e => { if (gesture?.edge && !phase && !reduced.matches && !modal() && Math.abs(gesture.y - (e.changedTouches[0]?.clientY ?? gesture.y)) > 28) go(active + gesture.dir); gesture = null; };
    const keys = e => {
      if (reduced.matches || modal() || e.altKey || e.ctrlKey || e.metaKey || e.target.closest?.('input,textarea,select,button,a,[contenteditable]')) return;
      const dirs = {ArrowDown:1, PageDown:1, ArrowUp:-1, PageUp:-1, ' ':e.shiftKey?-1:1};
      if (e.key === 'Escape' && phase?.kind === 'scene') { setStage(active, 'ready'); finish(); return; }
      if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); if(!phase) go(e.key === 'Home' ? 0 : 5); return; }
      if (dirs[e.key] && (phase || move(dirs[e.key], e.key.startsWith('Arrow') ? 40 : innerHeight * .8))) e.preventDefault();
    };
    const click = e => {
      if (reduced.matches || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest?.('a[href^="#"]');
      const next = link ? ids.indexOf(link.getAttribute('href').slice(1)) : -1;
      if (next < 0) return;
      e.preventDefault(); if (phase) queued = next; else go(next);
    };
    const onScroll = () => {
      if (reduced.matches) return;
      if (phase) {
        if (phase.kind !== 'scroll' && Math.abs(window.scrollY - phase.pin) > 2) scroll(phase.pin);
        return;
      }
      clearTimeout(settleTimer);
      settleTimer = setTimeout(() => { const p = pageAt(); if (p !== active) go(p); }, 110);
    };
    const onResize = () => {
      if (phase?.kind === 'scene') { scroll(topOf(active)); phase.pin = window.scrollY; phase.target = titleTarget(active, geometry()); phase.holoTargets = null; }
      schedule();
    };
    const configure = () => {
      phase = null; queued = null; lock(false); clearTimeout(settleTimer); cancelAnimationFrame(raf); raf = 0;
      root.classList.toggle('journey-scroll-controlled', !reduced.matches);
      root.classList.toggle('portfolio-cinematic', !reduced.matches);
      active = pageAt();
      for (let i=1; i<=4; i++) { setStage(i, 'ready'); clearEffect(i); }
      if (reduced.matches) { hide(); return; }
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
    return () => {
      disposed = true; clearTimeout(settleTimer); cancelAnimationFrame(raf); lock(false);
      root.classList.remove('journey-scroll-controlled', 'portfolio-cinematic');
      for(let i=1; i<=4; i++) { setStage(i,'ready'); clearEffect(i); }
      window.removeEventListener('wheel', wheel); window.removeEventListener('touchstart', touchStart);
      window.removeEventListener('touchmove', touchMove); window.removeEventListener('touchend', touchEnd); window.removeEventListener('touchcancel', touchEnd);
      window.removeEventListener('keydown', keys); document.removeEventListener('click', click);
      window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onResize); reduced.removeEventListener('change', configure);
    };
  }, []);
  return (
    <div className="scroll-runner-track" ref={trackRef} data-active="false" aria-hidden="true">
      <RunnerCar />
      <div className="scroll-runner" ref={runnerRef} data-running="false">
        <svg viewBox="0 0 64 64" className="runner-figure" fill="none"
          xmlns="http://www.w3.org/2000/svg">
          <g className="runner-speed" stroke="currentColor" strokeLinecap="round" strokeWidth=".7">
            <path d="M3 23h12M7 30h8M2 37h10" />
          </g>
          <ellipse cx="30" cy="60" rx="16" ry="2" fill="currentColor" opacity=".13" />
          <g className="runner-bob" strokeLinecap="round" strokeLinejoin="round">
            {/* Straight-cut formal trousers with pressed creases and polished dress shoes. */}
            <g className="runner-leg runner-back">
              <path d="M23.8 34H31.8L31.5 46H24.4Z" fill="#101114" stroke="#51545b" strokeWidth=".65" />
              <g className="runner-shin runner-back">
                <path d="M24.4 44H31.5L31.8 54.5H24.1Z" fill="#111215" stroke="#51545b" strokeWidth=".65" />
                <path d="M28.7 45.5L28.6 53.5" stroke="#32353a" strokeWidth=".55" />
                <path d="M24.6 54.1H31.3L34.8 55.4Q37.1 56.5 35 58.1H24.1Q23.4 56.5 24.6 54.1Z" fill="#08090b" stroke="#858a90" strokeWidth=".55" />
                <path d="M24.4 58.1H35M31.5 55.1L34 55.7" stroke="#55585e" strokeWidth=".75" />
              </g>
            </g>
            <g className="runner-leg runner-front">
              <path d="M24 34H32.2L31.8 46H24.4Z" fill="#191a1d" stroke="#686c73" strokeWidth=".65" />
              <path d="M29.5 35.3L29.2 44.5" stroke="#4a4d53" strokeWidth=".55" />
              <g className="runner-shin runner-front">
                <path d="M24.4 44H31.8L32 54.5H24Z" fill="#151619" stroke="#686c73" strokeWidth=".65" />
                <path d="M29.2 45.4L29 53.6" stroke="#494c52" strokeWidth=".55" />
                <path d="M24.6 54H31.6L35.7 55.5Q38 56.7 35.9 58.2H24Q23.4 56.7 24.6 54Z" fill="#090a0c" stroke="#a0a4aa" strokeWidth=".65" />
                <path d="M24.4 58.2H36M31.7 54.9L34 55.3M31.7 55.9L34.9 56.4" stroke="#62666c" strokeWidth=".6" />
              </g>
            </g>
            <g className="hero-meditation-legs">
              <path d="M28 35Q12 34 10 42Q10 48 31 48L45 45Q51 42 46 38Q39 34 28 35Z" fill="#121316" stroke="#656970" strokeWidth=".85"/>
              <path d="M25 35Q42 35 46 41L22 49Q16 51 14 47L36 39" fill="#1a1b1e" stroke="#5b5f66" strokeWidth=".8"/>
              <path d="M10 41Q14 36 20 39L41 46L37 50L13 47Q9 46 10 41Z" fill="#141518" stroke="#4e5158" strokeWidth=".8"/>
              <path d="M36 46L43 44Q47 45 47 48L39 51L34 49Z M15 45L22 47L19 51L10 50Q7 47 10 46Z" fill="#101114" stroke="#969ba3" strokeWidth=".8"/>
            </g>
            <g className="runner-torso">
              {/* Rear white shirt sleeve and hand. */}
              <g className="runner-arm runner-back">
                <path d="M24.8 19.5L15.8 29.7L21.5 34.8" stroke="#a77d65" strokeWidth="4.2" />
                <path d="M15.8 29.7L21.5 34.8" stroke="#d5a687" strokeWidth="3.5" />
                <path d="M24.8 19.5L16.6 28.8" stroke="#989da5" strokeWidth="6.1" />
                <path d="M24.8 19.5L16.6 28.8" stroke="#e9ebee" strokeWidth="5" />
                <path d="M14.6 27.4L18.7 30.8" stroke="#fff" strokeWidth="1.5" />
              </g>
              {/* Formal shirt and belt. */}
              {/* Open-collar, tucked-in white dress shirt; tailored waist. */}
              <path d="M26.8 13.8L26 19.2L30.7 24L34.2 18.5L32.4 13.5Z" fill="#d5a685" />
              <path d="M25.8 16L21.5 17.8Q19 18.7 18.7 22L22.5 32.7L35.2 32.7L39 22Q39 19 36.5 17.8L33.5 16L30.6 23.1Z" fill="#fafafa" stroke="#a1a5ad" strokeWidth=".65" />
              <path d="M20.2 20.5L23.5 23.7L25 32.5H22.6L19.7 23Z" fill="#d7dade" />
              <path d="M36.5 21L38.3 23L35.1 32.6H33.3L35.2 25Z" fill="#d5d8dd" />
              <path d="M25.8 16L30.6 23.1L25.4 21.2L23.9 18.2Z M33.5 16L30.6 23.1L34.8 21.1L35.5 18.2Z" fill="#fff" stroke="#adb0b7" strokeWidth=".45" />
              <path d="M30.6 23.1V32.7" stroke="#b7bbc2" strokeWidth=".55" />
              <path d="M25 26L25.8 29.8L25 32.3M34.3 26.5L33.5 30.5" stroke="#c7cbd0" strokeWidth=".55" />
              {[25,28,31].map(y=><circle key={y} cx="31.1" cy={y} r=".35" fill="#8b9098" />)}
              <path d="M22.5 32.7H35.2L35.4 35.5H22.3Z" fill="#101114" stroke="#5f6269" strokeWidth=".45" />
              <path d="M22.8 33.3H34.9" stroke="#303238" strokeWidth=".65" />
              <rect x="28.9" y="32.9" width="2.6" height="1.4" rx=".25" fill="#73767b" />
              {/* Front articulated white shirt sleeve, cuff and hand. */}
              <g className="runner-arm runner-front">
                <path d="M33.7 20.8L42.2 28.4L47.2 37" stroke="#a87960" strokeWidth="4.8" />
                <path d="M42.2 28.4L47.2 37" stroke="#e0b495" strokeWidth="3.8" />
                <path d="M33.7 20.8L41.8 28" stroke="#9a9fa7" strokeWidth="6.9" />
                <path d="M33.7 20.8L41.8 28" stroke="#fafafa" strokeWidth="5.7" />
                <path d="M35.4 21.4L40.4 25.9" stroke="#c2c7cf" strokeWidth=".7" />
                <path d="M39.8 30L44.1 25.5" stroke="#fff" strokeWidth="1.5" />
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
                <path className="hammer-back-arm" stroke="#8c919a" strokeWidth="6.5" pathLength="100" strokeDasharray="55 100" />
                <path className="hammer-back-arm" stroke="#d9aa8a" strokeWidth="3.8" />
                <path className="hammer-back-arm" stroke="#fafafa" strokeWidth="5" pathLength="100" strokeDasharray="54 100" />
                <path className="hammer-front-arm" stroke="#9da3ac" strokeWidth="7" pathLength="100" strokeDasharray="55 100" />
                <path className="hammer-front-arm" stroke="#d9aa8a" strokeWidth="3.8" />
                <path className="hammer-front-arm" stroke="#fafafa" strokeWidth="5.5" pathLength="100" strokeDasharray="54 100" />
                <g className="hammer-shaft">
                  <path d="M0 10V-29" stroke="#111" strokeWidth="4.7" />
                  <path d="M0 10V-29" stroke="#b37a45" strokeWidth="2.8" />
                  <path d="M0 10V1" stroke="#444951" strokeWidth="3.5" />
                  <rect x="-10" y="-35" width="20" height="12" rx="1.5" fill="#747d88" stroke="#d7dce2" strokeWidth=".9" />
                  <path d="M-9 -33H9M-9 -25H9" stroke="#c2c9d0" strokeWidth="1.1" />
                  <path d="M-7 -35V-23M7 -35V-23" stroke="#343941" strokeWidth="1.5" />
                </g>
                <circle className="hammer-back-hand" r="2.25" fill="#c69b7d" stroke="#805e4e" strokeWidth=".4" />
                <circle className="hammer-front-hand" r="2.5" fill="#dfb18e" stroke="#805e4e" strokeWidth=".4" />
              </g>
              <g className="hero-meditation-arms" fill="none">
                <path d="M16 31L15 40M44 31L43 40" stroke="#d9aa8a" strokeWidth="3.8"/>
                <path d="M23 21L16 31M36 21L44 31" stroke="#969ba3" strokeWidth="6.5"/>
                <path d="M23 21L16 31M36 21L44 31" stroke="#fafafa" strokeWidth="5.1"/>
                <path d="M13.6 29.5L18.4 32.5M41.5 32.5L46.4 29.5" stroke="#fff" strokeWidth="1.4"/>
                <path d="M12 41L16 40L19 41M40 41L44 40L47 41" stroke="#dfb18e" strokeWidth="2.8"/>
                <circle cx="15.8" cy="40.2" r="1.2" stroke="#f1c3a1" strokeWidth=".7"/>
                <circle cx="43.8" cy="40.2" r="1.2" stroke="#f1c3a1" strokeWidth=".7"/>
              </g>
              <g className="hero-worn-medals">
                <path d="M25 16L30 27L35 16" stroke="#b92c37" strokeWidth="1.7" />
                <circle cx="30" cy="27" r="2.65" fill="#e7aa36" stroke="#fff0ba" strokeWidth=".6" />
                <circle cx="30" cy="27" r="1.6" fill="#ffd76f" stroke="#ac762d" strokeWidth=".3" />
              </g>
              {/* Anime-inspired swept-back layered hair, amber eye and sharp jaw. */}
              <g transform="translate(29 14) scale(1.12) translate(-29 -14)">
                {/* Low tied hair behind the head, with individual loose strands. */}
                <path d="M24.8 8.8Q18.3 8 18.4 13Q18 16 14.4 17Q20 18.3 23.4 14.8L26.5 11Z" fill="#131419" stroke="#65616a" strokeWidth=".55" />
                <path d="M24.9 11Q20.2 10.1 20.6 13.6L17.9 16" stroke="#68646d" strokeWidth=".55" />
                <path d="M23.5 10.9L25.3 12" stroke="#a6a2aa" strokeWidth="1" />
                {/* Angular profile, exposed eye and short beard. */}
                <path d="M24.8 5.6Q30.3 2.5 34.7 6.1L35.5 9.5L38 11.3L35.8 12.3L35.4 14.2L33 16.8L28.2 15.4L25.5 12.7L23.8 9.5Z" fill="#e7b48e" stroke="#95664f" strokeWidth=".55" />
                <path d="M26.2 11.5L28.3 14.7L33 16.8L35.4 14.2L33.5 15L30.2 14.7Z" fill="#ae785d" />
                <path d="M30.6 8.7Q32.8 7.6 35 8.7" stroke="#32241f" strokeWidth=".85" />
                <path d="M30.8 9.6L35.3 9L33.7 11L31.7 10.8Z" fill="#faf0d9" stroke="#51372c" strokeWidth=".45" />
                <ellipse cx="33.5" cy="9.8" rx=".85" ry="1" fill="#d9a13d" />
                <path d="M33.6 9.2v1.2" stroke="#30231c" strokeWidth=".6" />
                <path d="M32.1 13.1Q34.1 12.4 35.1 13.2M32.5 14.3L34.4 14" stroke="#4d342c" strokeWidth=".65" />
                <path d="M28.3 14.1L29.4 15.5L32.7 17L34.4 15.1L32.2 15.7L30.5 14.8Z" fill="#3b2926" />
                {/* Layered, windswept black hair based on the uploaded hero. */}
                <path d="M24.5 11.5Q20.8 8.3 22.5 4.7Q24.1 1 28.3 1.7Q33.1 -1 36.3 2.6L38.7 4.1L35.9 4.4L39.1 6.3Q35.6 6.7 32.6 4.9Q30.4 7.7 29.8 11.1L27.7 8.2Q25.5 10 26.5 13.3Z" fill="#15151a" stroke="#77737b" strokeWidth=".5" />
                <path d="M23.5 6.7Q24.7 2.5 30.5 2.5M25.4 5.2Q30.8 1.2 35.7 3.9M31 3Q33.8 3.2 36.9 5.5" stroke="#77717b" strokeWidth=".48" />
                <path d="M29.9 5.7Q27.8 9.1 28.4 12.3M25 7.3Q23.7 10 25.2 12.4" stroke="#56515c" strokeWidth=".55" />
                <path d="M25.6 10.4Q23.8 9.1 24 11.3Q24.4 13 26.1 12.4" fill="#d29c79" stroke="#94664e" strokeWidth=".45" />
              </g>
            </g>
          </g>
        </svg>
      </div>
      <RunnerCar foreground />
      <svg className="scene-knowledge" aria-hidden="true">
        <g className="knowledge-ring">
          <ellipse rx="75" ry="15" fill="#741221" fillOpacity=".16" stroke="#d62b45" strokeWidth="1.5"/>
          <ellipse rx="60" ry="10" fill="none" stroke="#fb5261" strokeDasharray="4 7" strokeWidth=".9"/>
        </g>
        <path className="knowledge-stream" fill="none" stroke="#ff4b63" strokeWidth="2.4" strokeDasharray="5 6" strokeLinecap="round"/>
        {[0,1,2].map(j=><g key={j} className="knowledge-book">
          <path d="M0 -9Q-11 -15 -24 -9V11Q-12 6 0 13Q12 6 24 11V-9Q11 -15 0 -9Z" fill="#39131c" stroke="#ff596d" strokeWidth="1.4"/>
          <path d="M0 -7Q-11 -13 -21 -7V8Q-12 3 0 10Q12 3 21 8V-7Q11 -13 0 -7Z" fill="#ecb6b7" stroke="#ff7786" strokeWidth=".6"/>
          <path d="M0 -7V10M-17 -4L-5 -2M-17 0L-5 2M5 -2L17 -4M5 2L17 0" stroke="#8c3143" strokeWidth=".9" fill="none"/>
        </g>)}
      </svg>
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
      delay={index * 75}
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

/* Page 6 only: the original particles remain behind this decorative scene. */
function ContactFinale() {
  return (
    <div className="contact-finale" aria-hidden="true">
      <div className="contact-red-moon">
        <svg viewBox="0 0 120 120" fill="none">
          <defs>
            <radialGradient id="contact-moon-color" cx=".34" cy=".27" r=".82">
              <stop stopColor="#e4504e"/><stop offset=".53" stopColor="#bb252e"/><stop offset="1" stopColor="#5a101c"/>
            </radialGradient>
            <clipPath id="contact-moon-disc"><circle cx="60" cy="60" r="55"/></clipPath>
          </defs>
          <circle cx="60" cy="60" r="55" fill="url(#contact-moon-color)" stroke="#f16662" strokeWidth=".65"/>
          <g clipPath="url(#contact-moon-disc)" fill="#661521" opacity=".27">
            <path d="M12 38Q32 18 43 32T64 48Q68 62 43 61T25 80Q9 70 12 38Z"/>
            <path d="M75 8Q65 24 81 35T105 49Q113 26 96 14Z"/>
            <path d="M69 79Q80 62 96 76T108 107L80 120Q66 104 69 79Z"/>
            <circle cx="48" cy="89" r="9"/><circle cx="77" cy="55" r="6"/><circle cx="31" cy="25" r="5"/>
          </g>
        </svg>
      </div>
      <div className="contact-road"><div className="contact-road-divider"/></div>
      <div className="contact-parked-scene">
        <div className="contact-parked-coupe">
          <RunnerCar idPrefix="contact-sport"/>
          <RunnerCar idPrefix="contact-sport" foreground/>
        </div>
        <svg className="contact-resting-hero" viewBox="0 0 180 84" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Feet rest on the road; hips rest on the rear deck of the coupe. */}
          <ellipse cx="151" cy="79" rx="19" ry="2.5" fill="#09090b" opacity=".65"/>
          <path d="M133 43L148 54L148 73" stroke="#52565c" strokeWidth="8.8"/>
          <path d="M133 43L148 54L148 73" stroke="#101114" strokeWidth="7.5"/>
          <path d="M145 72H151V75L155 76Q157 77 155 79H144Z" fill="#090a0c" stroke="#8d939d" strokeWidth=".7"/>
          <path d="M135 43L155 51L160 73" stroke="#656970" strokeWidth="9"/>
          <path d="M135 43L155 51L160 73" stroke="#191a1d" strokeWidth="7.7"/>
          <path d="M157 72H163V75L167 76Q169 77 167 79H156Z" fill="#090a0c" stroke="#a1a5ac" strokeWidth=".7"/>
          <path d="M145 79H155M157 79H167" stroke="#585b60" strokeWidth=".8"/>
          <g transform="translate(104 9)">
            {/* Support arm reaches back onto the trunk. */}
            <path d="M16 29L13 34" stroke="#d3a486" strokeWidth="3.6"/>
            <path d="M22 20L16 29" stroke="#858b94" strokeWidth="6"/>
            <path d="M22 20L16 29" stroke="#f1f2f4" strokeWidth="4.9"/>
            <path d="M13.9 27.6L18.1 30.5" stroke="#fff" strokeWidth="1.3"/>
            <path d="M13 34L10 34" stroke="#d3a486" strokeWidth="3.2"/>
              {/* Open-collar, tucked-in white dress shirt; tailored waist. */}
              <path d="M26.8 13.8L26 19.2L30.7 24L34.2 18.5L32.4 13.5Z" fill="#d5a685" />
              <path d="M25.8 16L21.5 17.8Q19 18.7 18.7 22L22.5 32.7L35.2 32.7L39 22Q39 19 36.5 17.8L33.5 16L30.6 23.1Z" fill="#fafafa" stroke="#a1a5ad" strokeWidth=".65" />
              <path d="M20.2 20.5L23.5 23.7L25 32.5H22.6L19.7 23Z" fill="#d7dade" />
              <path d="M36.5 21L38.3 23L35.1 32.6H33.3L35.2 25Z" fill="#d5d8dd" />
              <path d="M25.8 16L30.6 23.1L25.4 21.2L23.9 18.2Z M33.5 16L30.6 23.1L34.8 21.1L35.5 18.2Z" fill="#fff" stroke="#adb0b7" strokeWidth=".45" />
              <path d="M30.6 23.1V32.7" stroke="#b7bbc2" strokeWidth=".55" />
              <path d="M25 26L25.8 29.8L25 32.3M34.3 26.5L33.5 30.5" stroke="#c7cbd0" strokeWidth=".55" />
              {[25,28,31].map(y=><circle key={y} cx="31.1" cy={y} r=".35" fill="#8b9098" />)}
              <path d="M22.5 32.7H35.2L35.4 35.5H22.3Z" fill="#101114" stroke="#5f6269" strokeWidth=".45" />
              <path d="M22.8 33.3H34.9" stroke="#303238" strokeWidth=".65" />
              <rect x="28.9" y="32.9" width="2.6" height="1.4" rx=".25" fill="#73767b" />

            {/* Relaxed front hand rests across his thigh. */}
            <path d="M40 29L36 36" stroke="#e0b495" strokeWidth="3.8"/>
            <path d="M36 21L40 29" stroke="#90959f" strokeWidth="6.4"/>
            <path d="M36 21L40 29" stroke="#fafafa" strokeWidth="5.2"/>
            <path d="M37.7 30.3L42.3 27.7" stroke="#fff" strokeWidth="1.3"/>
            <path d="M36 36L39 37" stroke="#e0b495" strokeWidth="3.4"/>
              <g transform="translate(29 14) scale(1.12) translate(-29 -14)">
                {/* Low tied hair behind the head, with individual loose strands. */}
                <path d="M24.8 8.8Q18.3 8 18.4 13Q18 16 14.4 17Q20 18.3 23.4 14.8L26.5 11Z" fill="#131419" stroke="#65616a" strokeWidth=".55" />
                <path d="M24.9 11Q20.2 10.1 20.6 13.6L17.9 16" stroke="#68646d" strokeWidth=".55" />
                <path d="M23.5 10.9L25.3 12" stroke="#a6a2aa" strokeWidth="1" />
                {/* Angular profile, exposed eye and short beard. */}
                <path d="M24.8 5.6Q30.3 2.5 34.7 6.1L35.5 9.5L38 11.3L35.8 12.3L35.4 14.2L33 16.8L28.2 15.4L25.5 12.7L23.8 9.5Z" fill="#e7b48e" stroke="#95664f" strokeWidth=".55" />
                <path d="M26.2 11.5L28.3 14.7L33 16.8L35.4 14.2L33.5 15L30.2 14.7Z" fill="#ae785d" />
                <path d="M30.6 8.7Q32.8 7.6 35 8.7" stroke="#32241f" strokeWidth=".85" />
                <path d="M30.8 9.6L35.3 9L33.7 11L31.7 10.8Z" fill="#faf0d9" stroke="#51372c" strokeWidth=".45" />
                <ellipse cx="33.5" cy="9.8" rx=".85" ry="1" fill="#d9a13d" />
                <path d="M33.6 9.2v1.2" stroke="#30231c" strokeWidth=".6" />
                <path d="M32.1 13.1Q34.1 12.4 35.1 13.2M32.5 14.3L34.4 14" stroke="#4d342c" strokeWidth=".65" />
                <path d="M28.3 14.1L29.4 15.5L32.7 17L34.4 15.1L32.2 15.7L30.5 14.8Z" fill="#3b2926" />
                {/* Layered, windswept black hair based on the uploaded hero. */}
                <path d="M24.5 11.5Q20.8 8.3 22.5 4.7Q24.1 1 28.3 1.7Q33.1 -1 36.3 2.6L38.7 4.1L35.9 4.4L39.1 6.3Q35.6 6.7 32.6 4.9Q30.4 7.7 29.8 11.1L27.7 8.2Q25.5 10 26.5 13.3Z" fill="#15151a" stroke="#77737b" strokeWidth=".5" />
                <path d="M23.5 6.7Q24.7 2.5 30.5 2.5M25.4 5.2Q30.8 1.2 35.7 3.9M31 3Q33.8 3.2 36.9 5.5" stroke="#77717b" strokeWidth=".48" />
                <path d="M29.9 5.7Q27.8 9.1 28.4 12.3M25 7.3Q23.7 10 25.2 12.4" stroke="#56515c" strokeWidth=".55" />
                <path d="M25.6 10.4Q23.8 9.1 24 11.3Q24.4 13 26.1 12.4" fill="#d29c79" stroke="#94664e" strokeWidth=".45" />
              </g>

          </g>
        </svg>
      </div>
    </div>
  );
}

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
      <ScrollRunner />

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
        <h2 className="section-title cinematic-title"><span>Skills &amp; Technologies</span></h2>
        <div className="scene-content">
        <SkillsExplorer />
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" data-slide="right">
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
              <button className="view-btn" aria-label={`View ${project.name}`}>
                View Details
              </button>
            </Reveal>
          ))}
        </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" data-slide="left">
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
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section id="achievements" data-slide="right">
        <h2 className="section-title cinematic-title"><span>Achievements</span></h2>
        <div className="scene-content">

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
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact" data-slide="left">
        <ContactFinale />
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
