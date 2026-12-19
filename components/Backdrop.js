"use client";
import { useEffect, useState } from "react";

// Shared night-sky decoration: stars, sparkles, floating bokeh and soft aurora glows.
export default function Backdrop() {
  const [d, setD] = useState({ stars: [], bokeh: [], sparkles: [] });

  useEffect(() => {
    const r = Math.random;
    const colors = ["#2f7bff", "#ff8a1f", "#f6c453", "#ffffff", "#4fd1ff"];
    setD({
      stars: Array.from({ length: 90 }, () => ({ x: r() * 100, y: r() * 100, s: 1 + r() * 2.4, d: r() * 4, t: 2 + r() * 3 })),
      bokeh: Array.from({ length: 16 }, (_, i) => ({
        x: r() * 100, s: 14 + r() * 46, d: -r() * 20, t: 14 + r() * 14,
        c: colors[i % colors.length],
      })),
      sparkles: Array.from({ length: 9 }, () => ({ x: 4 + r() * 92, y: 6 + r() * 70, s: 12 + r() * 16, d: r() * 5, t: 3 + r() * 3 })),
    });
  }, []);

  return (
    <>
      <div className="aurora a1" />
      <div className="aurora a2" />
      {d.stars.map((s, i) => (
        <span key={i} className="star" style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, animationDelay: `${s.d}s`, animationDuration: `${s.t}s` }} />
      ))}
      {d.sparkles.map((s, i) => (
        <span key={`sp${i}`} className="sparkle" style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, animationDelay: `${s.d}s`, animationDuration: `${s.t}s` }} />
      ))}
      {d.bokeh.map((b, i) => (
        <span key={`b${i}`} className="bokeh" style={{ left: `${b.x}%`, width: b.s, height: b.s, background: b.c, animationDelay: `${b.d}s`, animationDuration: `${b.t}s` }} />
      ))}
      <span className="shooting a" />
      <span className="shooting b" />
      <div className="horizon" />
    </>
  );
}
