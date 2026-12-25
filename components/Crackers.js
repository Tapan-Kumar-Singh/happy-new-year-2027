"use client";
import { useEffect, useRef } from "react";

const COLORS = ["#f6c453", "#d4af37", "#ffffff", "#f3dc9a", "#ffffff", "#ffffff", "#d4af37"];
const pick = () => COLORS[(Math.random() * COLORS.length) | 0];

// Confetti + sparks shooting up out of the gift box
function cone(list, x, y, count) {
  for (let i = 0; i < count; i++) {
    const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.1;
    const sp = 7 + Math.random() * 13;
    const paper = Math.random() < 0.7;
    list.push({
      kind: paper ? "paper" : "spark",
      x, y,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp,
      g: paper ? 0.18 : 0.28,
      drag: paper ? 0.955 : 0.975,
      size: paper ? 6 + Math.random() * 6 : 1.5 + Math.random() * 2,
      rot: Math.random() * 6,
      vr: (Math.random() - 0.5) * 0.4,
      life: 90 + Math.random() * 70,
      color: pick(),
    });
  }
}

// Round firework burst in the sky
function firework(list, x, y, count) {
  const c1 = pick();
  const c2 = pick();
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const sp = 2 + Math.random() * 7;
    list.push({
      kind: "spark",
      x, y,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp,
      g: 0.08,
      drag: 0.965,
      size: 1.5 + Math.random() * 2,
      rot: 0, vr: 0,
      life: 50 + Math.random() * 35,
      color: i % 2 ? c1 : c2,
    });
  }
}

export default function Crackers({ fire, originRef }) {
  const canvasRef = useRef(null);
  const particles = useRef([]);

  // animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    let raf;
    let last = performance.now();
    const loop = (now) => {
      const dt = Math.min((now - last) / 16.67, 3);
      last = now;
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);
      const list = particles.current;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.life -= dt;
        if (p.life <= 0 || p.y > h + 30) {
          list.splice(i, 1);
          continue;
        }
        const drag = Math.pow(p.drag, dt);
        p.vx *= drag;
        p.vy = p.vy * drag + p.g * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        ctx.globalAlpha = Math.min(1, p.life / 20);
        ctx.fillStyle = p.color;
        if (p.kind === "paper") {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.scale(1, Math.cos(p.rot * 2));
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  // each time `fire` increases, play the cracker show
  useEffect(() => {
    if (!fire) return;
    const list = particles.current;
    const r = originRef.current?.getBoundingClientRect();
    const ox = r ? r.left + r.width / 2 : window.innerWidth / 2;
    const oy = r ? r.top + r.height * 0.35 : window.innerHeight * 0.6;
    const timers = [];

    cone(list, ox, oy, 140);
    for (let i = 1; i <= 8; i++) timers.push(setTimeout(() => cone(list, ox, oy, 60), i * 260));
    [500, 850, 1200, 1600, 2000, 2500].forEach((ms) =>
      timers.push(
        setTimeout(
          () =>
            firework(
              list,
              window.innerWidth * (0.15 + Math.random() * 0.7),
              window.innerHeight * (0.1 + Math.random() * 0.35),
              70
            ),
          ms
        )
      )
    );
    return () => timers.forEach(clearTimeout);
  }, [fire, originRef]);

  return <canvas ref={canvasRef} className="crackers" aria-hidden="true" />;
}
