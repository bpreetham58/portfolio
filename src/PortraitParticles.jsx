import { useEffect, useRef } from "react";

/* ---------- tweak these ---------- */
const FIT_HEIGHT = 0.92;  // portrait height as a fraction of the hero (1 = full height)
const ZOOM = 1;          // >1 zooms in on your face/shoulders
const STEP = 3;          // dot spacing in px; lower = denser, higher = lighter on CPU
const BG_TOL = 60;       // background colour match; raise if background dots remain
const GAMMA = 1.9;      // <1 brightens everything, >1 adds contrast (eyes/mouth get darker)
const DOT = 0.95;        // max dot size as a fraction of the grid cell (keep < 1 so dots never fuse)
/* --------------------------------- */

const FILL = [
  "rgba(255,255,255,.4)", "rgba(255,255,255,.65)",
  "rgba(255,255,255,.88)", "rgba(255,255,255,1)",
];

export default function PortraitParticles({ src }) {
  const box = useRef(null);
  const cv = useRef(null);

  useEffect(() => {
    const canvas = cv.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hero = box.current.closest(".hero");
    const mouse = { x: -9999, y: -9999 };
    let groups = [[], [], [], []];
    let settled = false;
    let all = [];
    let raf, W, H, dpr, t;
    const img = new Image();

    const build = () => {
      if (!img.width) return;
      const r = box.current.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.width = Math.round(r.width * dpr);
      H = canvas.height = Math.round(r.height * dpr);

      // 1) draw the photo centred, top-aligned
      const scale = ((H * FIT_HEIGHT) / img.height) * ZOOM;
      const iw = img.width * scale, ih = img.height * scale;
      const ox = (W - iw) / 2, oy = 0;
      const full = document.createElement("canvas");
      full.width = W; full.height = H;
      full.getContext("2d").drawImage(img, ox, oy, iw, ih);

      // 2) shrink to one pixel per dot cell (this averages colours = free smoothing)
      const step = Math.max(2, Math.round(STEP * dpr));
      const gw = Math.ceil(W / step), gh = Math.ceil(H / step);
      const small = document.createElement("canvas");
      small.width = gw; small.height = gh;
      const sctx = small.getContext("2d", { willReadFrequently: true });
      sctx.imageSmoothingQuality = "high";
      sctx.drawImage(full, 0, 0, gw, gh);
      const px = sctx.getImageData(0, 0, gw, gh).data;

      const N = gw * gh;
      const alpha = (c) => px[c * 4 + 3];
      const dist2 = (a, b) => {
        const dr = px[a * 4] - px[b * 4], dg = px[a * 4 + 1] - px[b * 4 + 1], db = px[a * 4 + 2] - px[b * 4 + 2];
        return dr * dr + dg * dg + db * db;
      };

      // 3) estimate the background colour from the photo's corners
      const inset = 2;
      const x0 = Math.max(0, Math.ceil(ox / step) + inset), x1 = Math.min(gw - 1, Math.floor((ox + iw) / step) - inset);
      const y0 = Math.max(0, Math.ceil(oy / step) + inset), y1 = Math.min(gh - 1, Math.floor((oy + ih) / step) - inset);
      let br = 0, bg = 0, bb = 0, bn = 0;
      for (const [cx, cy] of [[x0, y0], [x1, y0]]) { // top corners only (bottom is usually clothing)
        for (let dy = 0; dy < 3; dy++) for (let dx = 0; dx < 3; dx++) {
          const c = (cy + dy) * gw + Math.min(gw - 1, Math.max(0, cx + (cx === x0 ? dx : -dx)));
          if (alpha(c) > 200) { br += px[c * 4]; bg += px[c * 4 + 1]; bb += px[c * 4 + 2]; bn++; }
        }
      }
      const keyed = bn > 6;
      if (keyed) { br /= bn; bg /= bn; bb /= bn; }
      const dBg = (c) => {
        const dr = px[c * 4] - br, dg = px[c * 4 + 1] - bg, db = px[c * 4 + 2] - bb;
        return dr * dr + dg * dg + db * db;
      };

      // 4) background = cells connected to the outside that look like the background.
      //    Because it has to be *connected*, similar-coloured spots inside your face stay solid.
      const isBg = new Uint8Array(N);
      const queue = new Int32Array(N);
      let qh = 0, qt = 0;
      for (let c = 0; c < N; c++) {
        if (alpha(c) < 20) { isBg[c] = 1; queue[qt++] = c; }
      }
      if (keyed) {
        for (let x = 0; x < gw; x++) for (const y of [0, gh - 1]) {
          const c = y * gw + x;
          if (!isBg[c] && dBg(c) < BG_TOL * BG_TOL) { isBg[c] = 1; queue[qt++] = c; }
        }
        for (let y = 0; y < gh; y++) for (const x of [0, gw - 1]) {
          const c = y * gw + x;
          if (!isBg[c] && dBg(c) < BG_TOL * BG_TOL) { isBg[c] = 1; queue[qt++] = c; }
        }
      }
      const nb = [1, -1, gw, -gw];
      while (qh < qt) {
        const c = queue[qh++];
        const cx = c % gw;
        const fromTransparent = alpha(c) < 20;
        for (let k = 0; k < 4; k++) {
          if ((k === 0 && cx === gw - 1) || (k === 1 && cx === 0)) continue;
          const n = c + nb[k];
          if (n < 0 || n >= N || isBg[n]) continue;
          if (!keyed) continue; // transparent PNG: alpha is enough
          const g = dBg(n);
          const ok = g < BG_TOL * BG_TOL ||
            (!fromTransparent && g < 120 * 120 && dist2(n, c) < 12 * 12); // follows soft gradients
          if (ok) { isBg[n] = 1; queue[qt++] = n; }
        }
      }
      // peel one ring of cells next to the background to kill halos
      if (keyed) {
        const edge = [];
        for (let c = 0; c < N; c++) {
          if (isBg[c]) continue;
          const cx = c % gw;
          for (let k = 0; k < 4; k++) {
            if ((k === 0 && cx === gw - 1) || (k === 1 && cx === 0)) continue;
            const n = c + nb[k];
            if (n >= 0 && n < N && isBg[n] && dBg(c) < (BG_TOL * 1.7) ** 2) { edge.push(c); break; }
          }
        }
        for (const c of edge) isBg[c] = 1;
      }

      // 5) brightness range of the subject (percentiles) so the face always reads
      const lum = new Float32Array(N);
      const ls = [];
      const faceLimit = ih * 0.5; // measure the range on the head only, so the shirt can't wash it out
      for (let c = 0; c < N; c++) {
        if (isBg[c]) continue;
        const l = (0.299 * px[c * 4] + 0.587 * px[c * 4 + 1] + 0.114 * px[c * 4 + 2]) / 255;
        lum[c] = l;
        if (Math.floor(c / gw) * step < faceLimit) ls.push(l);
      }
      if (!ls.length) return;
      ls.sort((a, b) => a - b);
      const lo = ls[Math.floor(ls.length * 0.03)];
      const hi = ls[Math.floor(ls.length * 0.97)];
      const span = Math.max(0.08, hi - lo);

      // 6) halftone grid: one square per cell, its AREA follows brightness
      groups = [[], [], [], []];
      all = [];
      for (let gy = 0; gy < gh; gy++) {
        for (let gx = 0; gx < gw; gx++) {
          const c = gy * gw + gx;
          if (isBg[c]) continue;
          const base = Math.pow(Math.min(1, Math.max(0, (lum[c] - lo) / span)), GAMMA);
          // dim the shirt so your face stays the brightest part
          const down = Math.min(1, Math.max(0, (gy * step - ih * 0.5) / (ih * 0.3)));
          const norm = base * (1 - 0.6 * down) * (px[c * 4 + 3] / 255);
          if (norm < 0.05) continue;
          const side = Math.max(1, step * DOT * Math.sqrt(norm));
          const hx = gx * step + (step - side) / 2;
          const hy = gy * step + (step - side) / 2;
          const p = {
            hx, hy,
            x: reduce ? hx : hx + (Math.random() - 0.5) * W * 0.6,
            y: reduce ? hy : hy + (Math.random() - 0.5) * H * 0.6,
            vx: 0, vy: 0,
            s: side,
          };
          groups[Math.min(3, Math.floor(norm * 3.99))].push(p);
          all.push(p);
        }
      }
      settled = false;
    };

    const draw = () => {
      let moving = !settled;
      const R = 120 * dpr;
      for (const p of all) {
        const dx = p.x - mouse.x, dy = p.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < R * R) {
          const d = Math.sqrt(d2) || 1;
          const f = (1 - d / R) * 6 * dpr;
          p.vx += (dx / d) * f; p.vy += (dy / d) * f;
        }
        p.vx += (p.hx - p.x) * 0.045;
        p.vy += (p.hy - p.y) * 0.045;
        p.vx *= 0.86; p.vy *= 0.86;
        p.x += p.vx; p.y += p.vy;
        if (!moving && (Math.abs(p.vx) > 0.02 || Math.abs(p.vy) > 0.02 ||
            Math.abs(p.hx - p.x) > 0.05 || Math.abs(p.hy - p.y) > 0.05)) moving = true;
      }
      if (moving) {
        ctx.clearRect(0, 0, W, H);
        for (let b = 0; b < 4; b++) {
          ctx.fillStyle = FILL[b];
          for (const p of groups[b]) ctx.fillRect(p.x, p.y, p.s, p.s);
        }
        settled = false;
      }
      // after one fully still frame, stop repainting until something moves again
      if (!moving) settled = true;
      else if (all.every((p) => Math.abs(p.vx) < 0.02 && Math.abs(p.vy) < 0.02 &&
        Math.abs(p.hx - p.x) < 0.05 && Math.abs(p.hy - p.y) < 0.05)) settled = true;
      raf = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = (e.clientX - r.left) * dpr;
      mouse.y = (e.clientY - r.top) * dpr;
    };

    // scroll progress (0..1) drives hero parallax/fade through a CSS variable
    const onScroll = () => {
      const p = Math.min(1, window.scrollY / (window.innerHeight * 0.9));
      hero.style.setProperty("--p", p.toFixed(3));
    };

    const onResize = () => { clearTimeout(t); t = setTimeout(build, 200); };

    img.onload = () => { build(); draw(); };
    img.src = src;

    window.addEventListener("pointermove", onMove);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [src]);

  return (
    <div className="portrait">
      <div className="portrait-box" ref={box}>
        <canvas ref={cv} aria-label="Portrait of Preetham B" />
      </div>
    </div>
  );
}
