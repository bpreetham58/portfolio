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

/* ---------- single runner: seated exit, run, seated entry ---------- */
function RunnerCar({ foreground = false }) {
  return (
    <div className={`journey-car ${foreground ? "journey-car-front" : "journey-car-back"}`}>
      <svg viewBox="0 0 144 76" xmlns="http://www.w3.org/2000/svg" fill="none">
        {foreground ? (
          <>
            {/* The sill and articulated GT door occlude the seated hero. */}
            <path d="M48 57H90L94 63H45Z" fill="#101216" stroke="#777d84" strokeWidth=".8" />
            <g transform="translate(89 20)">
              <g className="journey-door">
                <path d="M0 0H-24Q-33 2-40 20V36L-34 39H0Z" fill="#c81620" stroke="#ff6971" strokeWidth="1.1" />
                <path d="M-3 3H-24Q-31 5-35 18H-3Z" fill="#242e36" stroke="#929da5" strokeWidth=".8" />
                <path d="M-31 5L-8 16H-15L-34 7Z" fill="#bfcbd3" opacity=".2" />
                <path d="M-39 24L0 21V25L-39 29Z" fill="#f2f2f2" />
                <path d="M-39 29L0 25V27L-39 31Z" fill="#202329" />
                <rect x="-27" y="21" width="18" height="16" rx="1.5" fill="#f3f3f3" stroke="#bfc2c6" strokeWidth=".5" />
                <text x="-18" y="32.8" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="800" fontStyle="italic" fontSize="11" fill="#15171a">07</text>
                <path d="M-8 20h5" stroke="#e8e8e8" strokeWidth="1.4" strokeLinecap="round" />
                <path d="M-38 36H-3" stroke="#761017" strokeWidth="1.1" />
              </g>
            </g>
          </>
        ) : (
          <>
            <ellipse cx="74" cy="69" rx="67" ry="4" fill="#000" opacity=".42" />
            {/* Rear carbon-fibre wing and supports (the nose points left). */}
            <path d="M110 34L114 15H118L117 35M126 36L130 16H134L133 37" fill="#21252b" stroke="#838991" strokeWidth=".8" />
            <path d="M107 12L141 12L139 16L108 17Z" fill="#17191e" stroke="#a2a5ab" strokeWidth="1" />
            <path d="M108 12H140" stroke="#d71921" strokeWidth="1.5" />
            <path d="M140 9V19L136 18V10Z" fill="#26292f" stroke="#888d95" strokeWidth=".7" />
            {/* Low, wide GT coupe silhouette. Retain the original doorway and seat coordinates. */}
            <path d="M4 49Q6 42 18 39L33 34L48 16Q54 10 66 10H84Q96 10 105 23L116 33L132 36Q139 39 140 47V58L133 62H9L4 58Z" fill="#c81620" stroke="#f3f3f3" strokeWidth="1.05" />
            <path d="M35 34L49 18Q55 13 66 13H84Q94 13 102 25L108 34Z" fill="#1b2229" stroke="#a7afb5" strokeWidth=".8" />
            <path d="M40 32L51 19Q54 16 61 16L55 32ZM94 17L103 30H94Z" fill="#64727e" />
            <path d="M60 11H86L89 13H58Z" fill="#ebedef" />
            <path d="M9 41L31 36L44 35L39 38L10 45Z" fill="#f5f5f5" />
            <path d="M95 36L112 33L134 37L138 40L116 38L95 41Z" fill="#f5f5f5" />
            <path d="M6 48L48 43V47L6 52ZM90 43L139 39V43L90 48Z" fill="#f2f2f2" />
            <path d="M6 52L48 47V49L6 54ZM90 48L139 43V45L90 50Z" fill="#22252b" />
            {/* Interior remains visible when the door opens. */}
            <path d="M89 20H63Q55 22 49 40V57H89Z" fill="#101115" stroke="#e85c63" strokeWidth="1.2" />
            <path d="M83 27Q77 25 76 33V46H62Q58 46 58 50V55H84Z" fill="#363b42" stroke="#9ca1a9" strokeWidth="1" />
            <path d="M80 30V45M79 48H62" stroke="#d71921" strokeWidth="1.2" />
            <path d="M55 39l6-8m-7 4 8 4" stroke="#aaa" strokeWidth="1.7" strokeLinecap="round" />
            {/* Splitter, vents, skirts, diffuser and LED lights. */}
            <path d="M4 54H14L17 60H46L48 57H90L94 60H130L136 54H140V61L132 64H5L2 61Z" fill="#16191d" stroke="#7c8189" strokeWidth=".7" />
            <path d="M3 61H17L15 64H1Z" fill="#b6bbc2" />
            <path d="M132 59H143L140 63H131Z" fill="#25292f" stroke="#828890" strokeWidth=".6" />
            <path d="M7 44L17 42L16 45L7 47Z" fill="#fff3cb" stroke="#fff" strokeWidth=".5" />
            <path d="M132 40L139 42V45L132 43Z" fill="#ff878c" />
            <path d="M40 42L46 39M41 44L47 41M42 46L48 43" stroke="#23252a" strokeWidth="1.2" />
            <path d="M96 50L105 46L103 53H96Z" fill="#14171b" stroke="#878b92" strokeWidth=".5" />
            {[28, 116].map(x => (
              <g key={x}>
                <circle cx={x} cy="57" r="13.3" fill="#101114" stroke="#858991" strokeWidth=".85" />
                <circle cx={x} cy="57" r="9.3" fill="#252a30" stroke="#b6bbc2" strokeWidth=".8" />
                <g transform={`translate(${x} 57)`}>
                  <g className="race-wheel-spokes">
                    <circle r="6.6" fill="#555b62" />
                    <path d="M4 -5Q7 -2 5 2" stroke="#d71921" strokeWidth="2.3" strokeLinecap="round" />
                    {Array.from({ length: 10 }, (_, i) => <path key={i} d="M0 -2V-8" stroke="#c6cad0" strokeWidth="1.3" strokeLinecap="round" transform={`rotate(${i * 36})`} />)}
                    <circle r="2.3" fill="#17191d" stroke="#dce0e4" strokeWidth=".8" />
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
    const track = trackRef.current;
    const runner = runnerRef.current;
    const sections = ["home", "skills", "projects", "education", "achievements", "contact"]
      .map(id => document.getElementById(id));
    if (!track || !runner || sections.some(s => !s)) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0, lastPage = -1, lastY = window.scrollY, lastX = null;
    let lastMotion = -Infinity, direction = -1, scene = null, current = null;
    const clamp = (x, a=0, b=1) => Math.max(a, Math.min(b, x));
    const mix = (a,b,t) => a+(b-a)*t;
    const ease = t => { t=clamp(t); return t*t*(3-2*t); };
    const part = (t,a,b) => ease((t-a)/(b-a));
    const set = (name,value) => track.style.setProperty(name,value);
    const neutral = [9,-9,0,0,12,-8,0]; // back/front thigh, knee, arm, torso angles
    const seated = [-82,-92,93,87,-20,-53,12];
    const oneFoot = [-80,-18,90,20,22,-45,24];
    const crouch = [-26,-14,52,35,23,-22,28];
    const blend = (a,b,t) => a.map((v,i)=>mix(v,b[i],t));
    const pose = angles => {
      ['back-leg','front-leg','back-knee','front-knee','back-arm','front-arm','torso'].forEach((key,i)=>runner.style.setProperty(`--pose-${key}`,`${angles[i]}deg`));
    };
    const schedule = () => { if (!raf) raf=requestAnimationFrame(update); };
    const update = (now=performance.now()) => {
      raf=0;
      const sy=window.scrollY, delta=sy-lastY; lastY=sy;
      const vw=document.documentElement.clientWidth, vh=window.innerHeight;
      const nav=Math.max(0,document.querySelector('.navbar')?.getBoundingClientRect().bottom||0);
      const center=(nav+vh)/2;
      const tops=sections.map(s=>s.getBoundingClientRect().top+sy);
      let page=0;
      for(let i=1;i<tops.length;i++) if(tops[i]<=sy+center) page=i;
      // The last snap may not advance beyond the contact threshold.
      if (sy >= tops[5]-nav-2) page=5;
      const mobile=vw<760, size=mobile?108:168, carW=Math.min(vw-16,mobile?190:280);
      const margin=mobile?8:26, right=Math.max(margin,vw-size-margin);
      const baseY=Math.max(nav+4,vh-size-(mobile?26:20));
      const ground=baseY+size*60/64;
      const carX=Math.max(4,vw-carW-margin), carY=ground-carW*71/144;
      set('--runner-size',`${size}px`); set('--car-width',`${carW}px`); set('--car-y',`${carY}px`);
      const anchors=[{y:tops[1]-nav,x:.78},{y:tops[2]-nav,x:.06},{y:tops[3]-nav,x:.95},{y:tops[4]-nav,x:.14},{y:tops[5]-center,x:.8}];
      let i=0; while(i<anchors.length-2 && sy>anchors[i+1].y)i++;
      const a=anchors[i], b=anchors[i+1], t=clamp((sy-a.y)/Math.max(1,b.y-a.y));
      const runX=mix(margin,right,mix(a.x,b.x,t));
      const runY=baseY-Math.sin(t*Math.PI)*(mobile?14:42);
      if (reduced.matches || page===0) {
        track.dataset.active='false'; runner.dataset.running='false'; scene=null; current=null; lastX=null; lastPage=page; return;
      }
      if (page!==lastPage) {
        if(page===1 && lastPage<=0) scene={kind:'exit',start:now};
        else if(page===5 && lastPage>=1 && lastPage<=4) scene={kind:'enter',start:now,from:current||{x:runX,y:runY}};
        else if(page===5) scene=null;
        else if(lastPage===5) scene={kind:'exit',start:now};
        else if(scene?.kind==='enter') scene=null;
        lastPage=page;
      }
      if(page===5 && !scene) { track.dataset.active='false'; runner.dataset.running='false'; current=null; lastX=null; return; }
      track.dataset.active='true';
      let x=runX,y=runY, scale=1, door=0, carOpacity=0, carOffset=0, running=false, angles=neutral, opacity=1;
      let hipX=null,hipY=null;
      // The seated hip is positioned on the actual seat, not outside the car.
      const seatX=carX+carW*73/144, seatY=carY+carW*47/144;
      const seatScale=mobile?.57:.55;
      const outsideX=Math.max(margin+size*.56, carX-size*.13);
      const standingHipY=baseY+size*34/64;
      const stepX=mix(seatX,outsideX,.65);
      const exitPose = u => {
        // u=0: seated, u=.35: one leg out, u=.65: crouching, u=1: upright.
        if(u<.36){const k=part(u,0,.36);return {hx:mix(seatX,stepX,k),hy:mix(seatY,standingHipY+size*.09,k),s:mix(seatScale,.78,k),p:blend(seated,oneFoot,k)};}
        if(u<.70){const k=part(u,.36,.70);return {hx:mix(stepX,outsideX,k),hy:mix(standingHipY+size*.09,standingHipY+size*.10,k),s:mix(.78,1,k),p:blend(oneFoot,crouch,k)};}
        const k=part(u,.70,1);return {hx:outsideX,hy:mix(standingHipY+size*.10,standingHipY,k),s:1,p:blend(crouch,neutral,k)};
      };
      if(scene) {
        const elapsed=now-scene.start;
        if(scene.kind==='exit') {
          const q=clamp(elapsed/2400);
          // Door opens first; only then do legs emerge, then the torso rises.
          door=part(q,.07,.23)*(1-part(q,.73,.86));
          carOpacity=1-part(q,.88,1); carOffset=carW*.8*part(q,.88,1);
          const v=exitPose(clamp((q-.23)/.48));
          hipX=v.hx; hipY=v.hy; scale=v.s; angles=v.p; direction=-1;
          opacity=q<.12?0:1;
          if(q>.71){const k=part(q,.71,1);hipX=mix(outsideX,runX+size*36/64,k);hipY=mix(standingHipY,runY+size*34/64,k);running=Math.abs(runX+size*36/64-outsideX)>2;direction=runX+size*36/64>outsideX?1:-1;}
          if(q>=1){scene=null;hipX=null;hipY=null;angles=neutral;scale=1;carOpacity=0;opacity=1;}
        } else {
          const q=clamp(elapsed/2200);
          carOpacity=part(q,0,.13)*(1-part(q,.88,1)); carOffset=carW*.8*part(q,.88,1);
          door=part(q,.12,.28)*(1-part(q,.72,.85)); direction=1;
          if(q<.34){const k=part(q,0,.34);x=mix(scene.from.x,outsideX-size*28/64,k);y=mix(scene.from.y,baseY,k);running=true;direction=x>=scene.from.x?1:-1;}
          else {const v=exitPose(1-part(q,.34,.72));hipX=v.hx;hipY=v.hy;scale=v.s;angles=v.p;opacity=1-part(q,.72,.82);direction=-1;}
          if(q>=1){scene=null;track.dataset.active='false';runner.dataset.running='false';current=null;lastX=null;return;}
        }
      } else {
        if(Math.abs(delta)>.25)lastMotion=now;
        if(lastX!==null && Math.abs(x-lastX)>.05)direction=x>lastX?1:-1;
        running=now-lastMotion<150;
      }
      // The transform origin is the hip, so bending/sitting doesn't float the figure.
      const pivotX=size*(direction===-1?36:28)/64, pivotY=size*34/64;
      if(hipX!==null){x=hipX-pivotX;y=hipY-pivotY;}
      set('--runner-x',`${x}px`);set('--runner-y',`${y}px`);set('--runner-scale',scale);
      set('--runner-pivot',`${pivotX}px ${pivotY}px`);
      set('--car-x',`${carX+carOffset}px`);set('--car-opacity',carOpacity);
      set('--race-wheel-angle',`${carOffset / (carW * 13.3 / 144) * 180 / Math.PI}deg`);
      set('--door-scale',Math.max(.12,1-door*.88));set('--door-skew',`${-door*17}deg`);
      runner.style.opacity=String(opacity);runner.style.setProperty('--runner-direction',direction);
      runner.dataset.running=String(running);pose(angles);
      current={x,y};lastX=x;
      if(scene || running) schedule();
    };
    const ro=typeof ResizeObserver!=='undefined'?new ResizeObserver(schedule):null;
    sections.forEach(s=>ro?.observe(s));
    window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);
    reduced.addEventListener('change',schedule);schedule();
    return ()=>{window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);reduced.removeEventListener('change',schedule);ro?.disconnect();cancelAnimationFrame(raf);};
  },[]);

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
            {/* Dark fitted denim and leather boots. Keep all joint pivots. */}
            <g className="runner-leg runner-back">
              <path d="M28 34L28 45" stroke="#666b73" strokeWidth="7.2" />
              <path d="M28 34L28 45" stroke="#252830" strokeWidth="5.8" />
              <g className="runner-shin runner-back">
                <path d="M28 45L28 54" stroke="#666b73" strokeWidth="5.8" />
                <path d="M28 45L28 54" stroke="#20232a" strokeWidth="4.5" />
                <path d="M25 51.8H30.6V54L34.2 55.2Q36 56.6 34.7 58H24.8Z" fill="#101114" stroke="#777d85" strokeWidth=".65" />
                <path d="M25 58H35" stroke="#b5b8bd" strokeWidth=".9" />
              </g>
            </g>
            <g className="runner-leg runner-front">
              <path d="M28 34L28 45" stroke="#9297a0" strokeWidth="7.3" />
              <path d="M28 34L28 45" stroke="#343942" strokeWidth="5.9" />
              <path d="M29.8 36V43" stroke="#777e89" strokeWidth=".6" />
              <g className="runner-shin runner-front">
                <path d="M28 45L28 54" stroke="#9297a0" strokeWidth="5.9" />
                <path d="M28 45L28 54" stroke="#2d323a" strokeWidth="4.6" />
                <path d="M25 51.8H31V54L35.7 55.5Q37.1 57 35.7 58H24.7Z" fill="#15171c" stroke="#a1a5ac" strokeWidth=".7" />
                <path d="M30.1 54.4L32.4 54.8M30.1 55.6L33.1 56" stroke="#aaaeb5" strokeWidth=".55" />
                <path d="M25 58H36" stroke="#e1e1e1" strokeWidth="1" />
              </g>
            </g>
            <g className="runner-torso">
              {/* Rear sleeve and hand behind the jacket. */}
              <g className="runner-arm runner-back">
                <path d="M24.8 19.5L15.8 29.7L19.5 33" stroke="#747982" strokeWidth="6" />
                <path d="M24.8 19.5L15.8 29.7L19.5 33" stroke="#202226" strokeWidth="4.8" />
                <path d="M19.5 33L21.5 34.8" stroke="#c39b80" strokeWidth="3.4" />
              </g>
              {/* White tee, structured black leather, lapels, seams and zipper. */}
              <path d="M26.8 13.8L26.5 18.4Q30 21 33.6 17.9L32.4 13.5Z" fill="#c99e80" />
              <path d="M25.5 17L30.1 18.8L34 16.8L36.9 33.4L22.8 33.4Z" fill="#e7e8e9" stroke="#a7aaae" strokeWidth=".5" />
              <path d="M25.7 16L21 17.9Q18.8 19 18.4 22.3L19.6 32.9L26.3 34.4L28.7 22.2Z" fill="#15171a" stroke="#969ba3" strokeWidth=".8" />
              <path d="M33.2 16L37.4 17.7Q40 19.2 40 22.3L38.1 33.6L31.9 34.5L31 22.1Z" fill="#212428" stroke="#969ba3" strokeWidth=".8" />
              <path d="M25.7 16L23 20.5L26 21.1L24.2 24.1L28.7 28.3L28.7 22.2Z" fill="#41454b" stroke="#a2a6ac" strokeWidth=".5" />
              <path d="M33.2 16L35.7 20.3L33.3 21.2L35.2 24L31.6 27.5L31 22.1Z" fill="#44494f" stroke="#a2a6ac" strokeWidth=".5" />
              <path d="M28.4 26.2L27.1 33.4M31.5 27.1L32.1 33.7" stroke="#aeb3bb" strokeWidth=".55" />
              <path d="M21.6 28.8L25.3 27.3M34.6 27.3L37.4 28.5" stroke="#c1c4ca" strokeWidth=".75" />
              <path d="M20 33L26.3 34.4M32 34.4L38 33.4" stroke="#666c74" strokeWidth="1.1" />
              <circle cx="34.9" cy="22.4" r=".7" fill="#d71921" />
              {/* Front articulated leather sleeve, cuff and hand. */}
              <g className="runner-arm runner-front">
                <path d="M33.7 20.8L42.2 28.4L45.5 34.5" stroke="#9a9fa7" strokeWidth="6.9" />
                <path d="M33.7 20.8L42.2 28.4L45.5 34.5" stroke="#25282d" strokeWidth="5.7" />
                <path d="M35.4 21.4L41.9 27.3" stroke="#666c75" strokeWidth=".8" />
                <path d="M44 32.9L47 34.2" stroke="#b9bdc5" strokeWidth=".8" />
                <path d="M45.6 34.8L47.2 37" stroke="#e0b495" strokeWidth="3.5" />
              </g>
              {/* Angular face, swept-back quiff, and slim black sunglasses. */}
              <path d="M24.1 6.7Q27.7 3.2 33.9 5.7L35.5 9.2L37 11.6L35.4 12.5L35.1 14.4L31.6 16.3L27 14.7L24 11Z" fill="#e2b99b" stroke="#b18b75" strokeWidth=".55" />
              <path d="M24.7 10.2Q22.5 7 24.1 4.1Q26.1 1.1 29.6 2.1Q33.6 .1 36 3.3L37.7 5.1L33.6 6L30 5.2L27.2 7L26 11.2Z" fill="#18191d" stroke="#858991" strokeWidth=".65" />
              <path d="M25.8 4.5Q29 2.7 33.9 3.7" stroke="#62666e" strokeWidth=".65" />
              <path d="M25.5 10Q23.4 8.6 23.6 11.4Q24.1 13 26 12.1" fill="#d3a98c" stroke="#ab826b" strokeWidth=".45" />
              <path d="M28 9.1L35.6 8.9L35.2 11.5L30.4 11.6L29.3 10.5Z" fill="#101216" stroke="#868b93" strokeWidth=".55" />
              <path d="M25.5 9.9L29.1 9.4M31.2 9.5L34.3 9.4" stroke="#626b77" strokeWidth=".6" />
              <path d="M30.2 14Q32.6 14.6 34.2 13.6" stroke="#8f6252" strokeWidth=".65" />
              <path d="M27.3 13.3L28.1 14.8L31.6 16.3L34.7 14.7" stroke="#473b35" strokeOpacity=".65" strokeWidth=".65" />
            </g>
          </g>
        </svg>
      </div>
      <RunnerCar foreground />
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
