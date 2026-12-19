"use client";
import { useEffect, useRef, useState } from "react";

/* ✏️ EDIT HERE — prices, wording and the WhatsApp number all live at the top. */
const WA_NUMBER = "917978166025";
const VIDEO_RATE = 399; // ₹ per minute

const PLANS = [
  {
    id: "web",
    icon: "web",
    tag: "Digital Storefront",
    name: "Website Design",
    price: 1999,
    unit: "one-time",
    blurb: "A polished, responsive website that makes your business look as grand as it is.",
    features: ["Elegant, mobile-first design", "Contact & WhatsApp button", "Fast loading, SEO-ready basics", "Delivered ready to launch"],
  },
  {
    id: "soft",
    icon: "code",
    tag: "Most Loved",
    name: "Software Development",
    price: 2999,
    unit: "one-time",
    featured: true,
    blurb: "Custom software workflows built around how your team really works.",
    features: ["Tailored to your process", "Clean, easy-to-use screens", "Reports & records in one place", "Guidance after delivery"],
  },
  {
    id: "app",
    icon: "mobile",
    tag: "Royal Pick",
    name: "Mobile App Development",
    price: 3999,
    unit: "one-time",
    blurb: "Put your business in your customers' pockets with a smooth, modern app.",
    features: ["Smooth, modern app design", "Built for customers & operations", "Notifications-ready structure", "Support to publish"],
  },
];

const VIDEO_PERKS = ["Script & storyboard help", "Voice-over & music", "Branded for your business", "Ready for WhatsApp & social"];
const STEPS = [
  ["I", "Choose your offer", "Pick the service that suits your business."],
  ["II", "Tell us on WhatsApp", "Share a few details and get a quick confirmation."],
  ["III", "We craft & deliver", "Your work is built with care and handed over ready to use."],
];

const waLink = (msg) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
const inr = (n) => Math.round(n).toLocaleString("en-IN");

function Icon({ type }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" };
  return (
    <svg viewBox="0 0 48 48" className="rl-icon" aria-hidden="true">
      {type === "web" && (<><rect x="6" y="9" width="36" height="26" rx="3" {...p} /><path d="M6 17h36M16 41h16M24 35v6" {...p} /><circle cx="11" cy="13" r=".8" fill="currentColor" /><circle cx="15" cy="13" r=".8" fill="currentColor" /></>)}
      {type === "code" && (<><path d="M17 15 7 24l10 9M31 15l10 9-10 9M27 11l-6 26" {...p} /></>)}
      {type === "mobile" && (<><rect x="14" y="5" width="20" height="38" rx="4" {...p} /><path d="M21 9h6" {...p} /><circle cx="24" cy="37" r="1.4" fill="currentColor" /><path d="m19 23 4 4 7-8" {...p} /></>)}
      {type === "film" && (<><rect x="6" y="10" width="36" height="28" rx="3" {...p} /><path d="m21 18 9 6-9 6z" {...p} /></>)}
    </svg>
  );
}

/* Counts up the first time it scrolls into view */
function CountUp({ to, duration = 1700 }) {
  const ref = useRef(null);
  const [v, setV] = useState(to);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setV(0);
    let raf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t) => {
        const k = Math.min(1, (t - t0) / duration);
        setV(to * (1 - Math.pow(1 - k, 4)));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to, duration]);
  return <span ref={ref}>{inr(v)}</span>;
}

/* Smoothly tweens to a new value (for the video calculator) */
function Tween({ value }) {
  const [v, setV] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    const start = from.current;
    const t0 = performance.now();
    let raf;
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / 380);
      const cur = start + (value - start) * (1 - Math.pow(1 - k, 3));
      from.current = cur;
      setV(cur);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <>{inr(v)}</>;
}

function Tilt({ className = "", children }) {
  const move = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    el.style.setProperty("--ry", `${(x - 0.5) * 9}deg`);
    el.style.setProperty("--rx", `${(0.5 - y) * 7}deg`);
  };
  const leave = (e) => {
    const el = e.currentTarget;
    ["--ry", "--rx"].forEach((k) => el.style.setProperty(k, "0deg"));
  };
  return <div className={className} onMouseMove={move} onMouseLeave={leave}>{children}</div>;
}

const Ornament = () => (<div className="rl-orn" aria-hidden="true"><i /><span>✦</span><i /></div>);

export default function OfferShowcase() {
  const root = useRef(null);
  const [dust, setDust] = useState([]);
  const [mins, setMins] = useState(2);

  useEffect(() => {
    setDust(Array.from({ length: 30 }, () => ({
      x: Math.random() * 100, s: 2 + Math.random() * 5, d: -Math.random() * 18,
      t: 10 + Math.random() * 14, w: (Math.random() - 0.5) * 80,
    })));
    const el = root.current;
    el.classList.add("rl-ready");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("rl-in"); io.unobserve(e.target); } });
    }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
    el.querySelectorAll("[data-reveal]").forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  const total = mins * VIDEO_RATE;
  const videoMsg = `Hello STK Coding! I'd like a ${mins}-minute service advertisement video (₹${inr(total)}).`;

  return (
    <main className="rl" ref={root}>
      <div className="rl-bg" aria-hidden="true">
        <div className="rl-glow g1" /><div className="rl-glow g2" />
        {dust.map((d, i) => (
          <span key={i} className="rl-dust" style={{ left: `${d.x}%`, width: d.s, height: d.s, animationDelay: `${d.d}s`, animationDuration: `${d.t}s`, "--w": `${d.w}px` }} />
        ))}
      </div>

      {/* ───────── HERO ───────── */}
      <section className="rl-hero">
        <svg className="rl-ring r1" viewBox="0 0 400 400" aria-hidden="true">
          <circle cx="200" cy="200" r="190" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 9" />
          <circle cx="200" cy="200" r="168" fill="none" stroke="currentColor" strokeWidth=".6" />
        </svg>
        <svg className="rl-ring r2" viewBox="0 0 400 400" aria-hidden="true">
          <circle cx="200" cy="200" r="190" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="30 12 4 12" />
        </svg>

        <svg className="rl-crown" viewBox="0 0 72 60" aria-hidden="true">
          <path pathLength="1" d="M8 46 14 16l12 14L36 8l10 22 12-14 6 30Z" />
          <path pathLength="1" d="M8 53h56" />
          <circle cx="14" cy="14" r="2.4" /><circle cx="36" cy="6" r="2.8" /><circle cx="58" cy="14" r="2.4" />
        </svg>

        <p className="rl-eyebrow">New Year 2027 · The Royal Collection</p>
        <h1 className="rl-title">
          <span className="rl-gold">Royal Offers</span>
          <span className="rl-sub">for Your Business</span>
        </h1>
        <p className="rl-lead">
          Begin 2027 with digital craftsmanship worthy of a crown — websites, software, mobile apps and
          cinematic advertisement videos, at prices made for the New Year.
        </p>
        <div className="rl-actions">
          <a className="rl-btn gold" href="#offers">Explore the offers</a>
          <a className="rl-btn ghost" href={waLink("Hello STK Coding! I'd like to know more about your New Year 2027 offers.")} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
        </div>
        <a className="rl-scroll" href="#offers" aria-label="Scroll to offers"><span /></a>
      </section>

      <div className="rl-marquee" aria-hidden="true">
        <div>
          {[0, 1].map((k) => (
            <span key={k}>
              Website Design <b>✦</b> Software Development <b>✦</b> Mobile Apps <b>✦</b> Advertisement Videos <b>✦</b> New Year 2027 <b>✦</b>{" "}
            </span>
          ))}
        </div>
      </div>

      {/* ───────── PRICING ───────── */}
      <section className="rl-section" id="offers">
        <header className="rl-head" data-reveal>
          <p className="rl-eyebrow">Choose your crown jewel</p>
          <h2>New Year Offer Prices</h2>
          <Ornament />
        </header>

        <div className="rl-grid">
          {PLANS.map((p, i) => (
            <div className="rl-cardWrap" key={p.id} data-reveal style={{ "--d": `${i * 140}ms` }}>
              <Tilt className={`rl-card ${p.featured ? "featured" : ""}`}>
                <span className="rl-corner tl" /><span className="rl-corner tr" /><span className="rl-corner bl" /><span className="rl-corner br" />
                <span className="rl-badge">{p.tag}</span>
                <div className="rl-iconWrap"><Icon type={p.icon} /></div>
                <h3>{p.name}</h3>
                <p className="rl-blurb">{p.blurb}</p>
                <div className="rl-price">
                  <small>₹</small><strong><CountUp to={p.price} /></strong>
                  <em>{p.unit}</em>
                </div>
                <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
                <a className="rl-btn gold full" href={waLink(`Hello STK Coding! I'd like to claim the ${p.name} New Year offer (₹${inr(p.price)}).`)} target="_blank" rel="noopener noreferrer">
                  Claim this offer
                </a>
              </Tilt>
            </div>
          ))}
        </div>
      </section>

      {/* ───────── VIDEO ADS ───────── */}
      <section className="rl-section rl-videoSec">
        <header className="rl-head" data-reveal>
          <p className="rl-eyebrow">Now showing</p>
          <h2>Services Advertisement Videos</h2>
          <Ornament />
        </header>

        <div className="rl-video" data-reveal>
          <div className="rl-copy">
            <div className="rl-vprice">
              <small>₹</small><strong><CountUp to={VIDEO_RATE} duration={1300} /></strong><em>/ minute</em>
            </div>
            <p className="rl-blurb">
              Show your services to the world with a cinematic advertisement video. Pay only for the
              minutes you need.
            </p>
            <ul>{VIDEO_PERKS.map((f) => <li key={f}>{f}</li>)}</ul>

            <div className="rl-calc">
              <label htmlFor="rl-mins">
                <span>Video length</span>
                <b>{mins} {mins === 1 ? "minute" : "minutes"}</b>
              </label>
              <input id="rl-mins" type="range" min="1" max="10" step="1" value={mins}
                style={{ "--p": `${((mins - 1) / 9) * 100}%` }}
                onChange={(e) => setMins(Number(e.target.value))} />
              <div className="rl-total">
                <span>Your estimate</span>
                <strong>₹<Tween value={total} /></strong>
              </div>
              <a className="rl-btn gold full" href={waLink(videoMsg)} target="_blank" rel="noopener noreferrer">
                Book my {mins}-minute video
              </a>
            </div>
          </div>

          <div className="rl-cinema" aria-hidden="true">
            <div className="rl-reel left" /><div className="rl-reel right" />
            <div className="rl-screen">
              <div className="rl-beam" />
              <div className="rl-play"><i /><i /><span><Icon type="film" /></span></div>
              <div className="rl-eq"><b /><b /><b /><b /><b /><b /><b /></div>
              <div className="rl-timeline"><span /></div>
              <p className="rl-rec"><i />Your brand · Now playing</p>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── STEPS ───────── */}
      <section className="rl-section rl-stepsSec">
        <header className="rl-head" data-reveal>
          <p className="rl-eyebrow">Simple as 1-2-3</p>
          <h2>How It Works</h2>
          <Ornament />
        </header>
        <div className="rl-steps">
          {STEPS.map(([n, t, d], i) => (
            <div className="rl-step" key={n} data-reveal style={{ "--d": `${i * 140}ms` }}>
              <span className="rl-num">{n}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ───────── FINAL CTA ───────── */}
      <section className="rl-cta" data-reveal>
        <span className="rl-corner tl" /><span className="rl-corner tr" /><span className="rl-corner bl" /><span className="rl-corner br" />
        <p className="rl-eyebrow">Happy New Year 2027</p>
        <h2 className="rl-gold">Begin the year like royalty</h2>
        <p className="rl-lead">Tell us what your business needs — we'll take care of the rest.</p>
        <a className="rl-btn gold big" href={waLink("Hello STK Coding! I'd like to claim a New Year 2027 offer.")} target="_blank" rel="noopener noreferrer">
          Claim your New Year offer
        </a>
        <p className="rl-fine">Offer prices in Indian Rupees (₹). Contact us to confirm what is included in your package.</p>
      </section>
    </main>
  );
}
