"use client";
import { useEffect, useRef, useState } from "react";
import Crackers from "./Crackers";
import GiftBox from "./GiftBox";
import Backdrop from "./Backdrop";

async function downloadGreetingPdf(clientName) {
  const flower = new Image();
  flower.src = "/rose-flower.png";
  const logo = new Image();
  logo.src = "/stk-coading-logo.PNG";
  await Promise.all([flower.decode(), logo.decode()]);

  const canvas = document.createElement("canvas");
  canvas.width = 1275;
  canvas.height = 1800;
  const ctx = canvas.getContext("2d");
  const flowerCanvas = document.createElement("canvas");
  flowerCanvas.width = flower.width;
  flowerCanvas.height = flower.height;
  const flowerContext = flowerCanvas.getContext("2d", { willReadFrequently: true });
  flowerContext.drawImage(flower, 0, 0);
  const flowerPixels = flowerContext.getImageData(0, 0, flower.width, flower.height);
  for (let i = 0; i < flowerPixels.data.length; i += 4) {
    const red = flowerPixels.data[i];
    const green = flowerPixels.data[i + 1];
    const blue = flowerPixels.data[i + 2];
    const minChannel = Math.min(red, green, blue);
    const maxChannel = Math.max(red, green, blue);
    if (minChannel > 218 && maxChannel - minChannel < 32) {
      flowerPixels.data[i + 3] *= Math.max(0, Math.min(1, (250 - minChannel) / 32));
    }
  }
  flowerContext.putImageData(flowerPixels, 0, 0);
  ctx.fillStyle = "#090d2a";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = "#f2c65c";
  ctx.lineWidth = 8;
  ctx.strokeRect(42, 42, 1191, 1716);
  ctx.lineWidth = 2;
  ctx.strokeRect(62, 62, 1151, 1676);
  ctx.textAlign = "center";
  ctx.fillStyle = "#ffe08a";
  ctx.font = "bold 26px Georgia, serif";
  ctx.fillText("A HEARTFELT NEW YEAR WISH", 637, 175);
  ctx.fillStyle = "#fff4d3";
  ctx.font = "bold 76px Georgia, serif";
  ctx.fillText("Happy New Year", 637, 285);
  ctx.fillStyle = "#f6c453";
  ctx.font = "italic bold 118px Georgia, serif";
  ctx.fillText("2027", 637, 405);

  const scale = Math.min(925 / flower.width, 610 / flower.height);
  const flowerWidth = flower.width * scale;
  const flowerHeight = flower.height * scale;
  ctx.drawImage(flowerCanvas, (canvas.width - flowerWidth) / 2, 465 + (610 - flowerHeight) / 2, flowerWidth, flowerHeight);

  ctx.fillStyle = "#ffe08a";
  const heading = `Dear ${clientName},`;
  let headingSize = 48;
  ctx.font = `bold ${headingSize}px Georgia, serif`;
  while (ctx.measureText(heading).width > 1000 && headingSize > 24) {
    headingSize -= 2;
    ctx.font = `bold ${headingSize}px Georgia, serif`;
  }
  ctx.fillText(heading, 637, 1160);
  ctx.fillStyle = "#ffffff";
  ctx.font = "30px Georgia, serif";
  ctx.fillText("May this New Year bring your business continued growth,", 637, 1225);
  ctx.fillText("loyal customers, and many wonderful journeys ahead.", 637, 1273);
  ctx.fillStyle = "#d7d9e5";
  ctx.font = "25px Georgia, serif";
  ctx.fillText("Thank you for being part of our journey. Wishing your team", 637, 1340);
  ctx.fillText("prosperity and success in the year ahead.", 637, 1382);
  ctx.fillStyle = "#ffe08a";
  ctx.font = "italic 30px Georgia, serif";
  ctx.fillText("With warm wishes, STK Coding", 637, 1485);
  // ───────── Royal footer ─────────
  const goldGrad = (x0, x1) => {
    const g = ctx.createLinearGradient(x0, 0, x1, 0);
    g.addColorStop(0, "#b8861b"); g.addColorStop(0.28, "#ffe9a8"); g.addColorStop(0.5, "#f6c453");
    g.addColorStop(0.72, "#ffe9a8"); g.addColorStop(1, "#b8861b");
    return g;
  };
  const roundRect = (x, y, w, h, r) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  };
  const diamond = (cx, cy, r) => {
    ctx.beginPath();
    ctx.moveTo(cx, cy - r); ctx.lineTo(cx + r, cy); ctx.lineTo(cx, cy + r); ctx.lineTo(cx - r, cy);
    ctx.closePath();
  };
  ctx.save();

  // 1) Ornamental divider: fading gold lines with a centre jewel
  const dividerY = 1520;
  [[110, 600, 0], [675, 1165, 1]].forEach(([x0, x1, flip]) => {
    const g = ctx.createLinearGradient(x0, 0, x1, 0);
    g.addColorStop(flip ? 1 : 0, "rgba(242,198,92,0)");
    g.addColorStop(flip ? 0 : 1, "rgba(242,198,92,1)");
    ctx.strokeStyle = g; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x0, dividerY); ctx.lineTo(x1, dividerY); ctx.stroke();
  });
  ctx.fillStyle = "#f6c453"; diamond(637, dividerY, 11); ctx.fill();
  ctx.fillStyle = "#090d2a"; diamond(637, dividerY, 5); ctx.fill();
  ctx.fillStyle = "#ffe9a8"; diamond(590, dividerY, 4); ctx.fill(); diamond(684, dividerY, 4); ctx.fill();

  // 2) Main panel
  const px = 100, py = 1544, pw = 1075, ph = 142;
  const panelFill = ctx.createLinearGradient(0, py, 0, py + ph);
  panelFill.addColorStop(0, "#1b2260"); panelFill.addColorStop(1, "#0b0f33");
  ctx.shadowColor = "rgba(0,0,0,0.55)"; ctx.shadowBlur = 24; ctx.shadowOffsetY = 8;
  roundRect(px, py, pw, ph, 20); ctx.fillStyle = panelFill; ctx.fill();
  ctx.shadowColor = "transparent"; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  const glow = ctx.createRadialGradient(637, py, 10, 637, py, 560);
  glow.addColorStop(0, "rgba(246,196,83,0.20)"); glow.addColorStop(1, "rgba(246,196,83,0)");
  roundRect(px, py, pw, ph, 20); ctx.fillStyle = glow; ctx.fill();
  roundRect(px, py, pw, ph, 20); ctx.strokeStyle = goldGrad(px, px + pw); ctx.lineWidth = 3; ctx.stroke();
  roundRect(px + 8, py + 8, pw - 16, ph - 16, 14); ctx.strokeStyle = "rgba(242,198,92,0.35)"; ctx.lineWidth = 1.2; ctx.stroke();
  // jewels on the four corners
  ctx.fillStyle = "#ffe9a8";
  [[px, py], [px + pw, py], [px, py + ph], [px + pw, py + ph]].forEach(([x, y]) => { diamond(x, y, 8); ctx.fill(); });
  ctx.fillStyle = "#090d2a";
  [[px, py], [px + pw, py], [px, py + ph], [px + pw, py + ph]].forEach(([x, y]) => { diamond(x, y, 3); ctx.fill(); });

  // 3) Logo plaque
  const lx = 128, ly = py + 24, lw = 212, lh = ph - 48;
  const plaque = ctx.createLinearGradient(0, ly, 0, ly + lh);
  plaque.addColorStop(0, "#fffdf6"); plaque.addColorStop(1, "#efe6d0");
  roundRect(lx, ly, lw, lh, 14); ctx.fillStyle = plaque; ctx.fill();
  roundRect(lx, ly, lw, lh, 14); ctx.strokeStyle = goldGrad(lx, lx + lw); ctx.lineWidth = 3; ctx.stroke();
  const logoScale = Math.min((lw - 36) / logo.width, (lh - 24) / logo.height);
  const logoWidth = logo.width * logoScale;
  const logoHeight = logo.height * logoScale;
  ctx.drawImage(logo, lx + (lw - logoWidth) / 2, ly + (lh - logoHeight) / 2, logoWidth, logoHeight);

  // 4) Vertical divider with jewel
  const dx = 372;
  const vg = ctx.createLinearGradient(0, py + 18, 0, py + ph - 18);
  vg.addColorStop(0, "rgba(242,198,92,0)"); vg.addColorStop(0.5, "rgba(242,198,92,1)"); vg.addColorStop(1, "rgba(242,198,92,0)");
  ctx.strokeStyle = vg; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(dx, py + 18); ctx.lineTo(dx, py + ph - 18); ctx.stroke();
  ctx.fillStyle = "#f6c453"; diamond(dx, py + ph / 2, 6); ctx.fill();

  // 5) "OUR SERVICES" heading with flanking lines
  const areaX = 396, areaW = 756, areaCx = areaX + areaW / 2;
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillStyle = "#ffe08a"; ctx.font = "bold 15px Georgia, serif";
  if ("letterSpacing" in ctx) ctx.letterSpacing = "5px";
  ctx.fillText("OUR SERVICES", areaCx + 2, py + 25);
  if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
  ctx.strokeStyle = "rgba(242,198,92,0.6)"; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(areaX + 30, py + 25); ctx.lineTo(areaCx - 98, py + 25); ctx.moveTo(areaCx + 98, py + 25); ctx.lineTo(areaX + areaW - 30, py + 25); ctx.stroke();

  // 6) Services — gold-ringed icon medallions with labels
  const services = [
    ["Website", "web"],
    ["Custom Software", "code"],
    ["Mobile App", "mobile"],
    ["Automation", "gear"],
    ["AI Video Ads", "spark"],
  ];
  const cellW = areaW / services.length;
  const iconCy = py + 72;
  services.forEach(([label, type], index) => {
    const cx = areaX + cellW * (index + 0.5);
    const cy = iconCy;
    // medallion
    const med = ctx.createRadialGradient(cx - 8, cy - 10, 2, cx, cy, 32);
    med.addColorStop(0, "#2a3290"); med.addColorStop(1, "#121847");
    ctx.beginPath(); ctx.arc(cx, cy, 30, 0, Math.PI * 2); ctx.fillStyle = med; ctx.fill();
    ctx.beginPath(); ctx.arc(cx, cy, 30, 0, Math.PI * 2); ctx.strokeStyle = goldGrad(cx - 30, cx + 30); ctx.lineWidth = 2.5; ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, 25, 0, Math.PI * 2); ctx.strokeStyle = "rgba(242,198,92,0.3)"; ctx.lineWidth = 1; ctx.stroke();
    // icon
    ctx.strokeStyle = "#ffe08a"; ctx.fillStyle = "#ffe08a"; ctx.lineWidth = 2.2;
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    if (type === "web") {
      ctx.strokeRect(cx - 12, cy - 11, 24, 17);
      ctx.beginPath(); ctx.moveTo(cx - 14, cy + 11); ctx.lineTo(cx + 14, cy + 11); ctx.moveTo(cx - 12, cy - 5); ctx.lineTo(cx + 12, cy - 5); ctx.stroke();
    } else if (type === "code") {
      ctx.beginPath(); ctx.moveTo(cx - 5, cy - 10); ctx.lineTo(cx - 15, cy); ctx.lineTo(cx - 5, cy + 10);
      ctx.moveTo(cx + 5, cy - 10); ctx.lineTo(cx + 15, cy); ctx.lineTo(cx + 5, cy + 10);
      ctx.moveTo(cx + 3, cy - 13); ctx.lineTo(cx - 3, cy + 13); ctx.stroke();
    } else if (type === "mobile") {
      roundRect(cx - 9, cy - 15, 18, 30, 4); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy + 10, 1.4, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(cx - 3, cy - 10); ctx.lineTo(cx + 3, cy - 10); ctx.stroke();
    } else if (type === "gear") {
      ctx.beginPath(); ctx.arc(cx, cy, 8, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, 2.6, 0, Math.PI * 2); ctx.fill();
      for (let a = 0; a < 8; a += 1) {
        const ang = (a * Math.PI) / 4;
        ctx.beginPath(); ctx.moveTo(cx + Math.cos(ang) * 10.5, cy + Math.sin(ang) * 10.5); ctx.lineTo(cx + Math.cos(ang) * 14.5, cy + Math.sin(ang) * 14.5); ctx.stroke();
      }
    } else if (type === "spark") {
      ctx.beginPath(); ctx.moveTo(cx, cy - 16); ctx.lineTo(cx + 4, cy - 4); ctx.lineTo(cx + 16, cy); ctx.lineTo(cx + 4, cy + 4); ctx.lineTo(cx, cy + 16); ctx.lineTo(cx - 4, cy + 4); ctx.lineTo(cx - 16, cy); ctx.lineTo(cx - 4, cy - 4); ctx.closePath(); ctx.fill();
    }
    // label
    ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#fff4d3";
    let labelSize = 18;
    ctx.font = `bold ${labelSize}px Georgia, serif`;
    while (ctx.measureText(label).width > cellW - 14 && labelSize > 13) {
      labelSize -= 1;
      ctx.font = `bold ${labelSize}px Georgia, serif`;
    }
    ctx.fillText(label, cx, py + ph - 19);
  });

  // 7) Tagline beneath the panel
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillStyle = "#f6c453"; ctx.font = "italic 21px Georgia, serif";
  ctx.fillText("STK Coding ✦ Crafting Digital Excellence ✦ WhatsApp +91 79781 66025", 637, 1712);
  ctx.restore();

  const jpegBlob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.94));
  const imageBytes = new Uint8Array(await jpegBlob.arrayBuffer());
  const encoder = new TextEncoder();
  const chunks = [];
  let byteLength = 0;
  const append = (chunk) => { chunks.push(chunk); byteLength += chunk.length; };
  const appendText = (text) => append(encoder.encode(text));
  const offsets = [0];
  appendText("%PDF-1.4\n");
  const addObject = (number, body) => {
    offsets[number] = byteLength;
    appendText(`${number} 0 obj\n${body}\nendobj\n`);
  };
  addObject(1, "<< /Type /Catalog /Pages 2 0 R >>");
  addObject(2, "<< /Type /Pages /Kids [3 0 R] /Count 1 >>");
  addObject(3, "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 5 0 R >> >> /Contents 4 0 R >>");
  const pageStream = "q\n595 0 0 842 0 0 cm\n/Im0 Do\nQ\n";
  addObject(4, `<< /Length ${pageStream.length} >>\nstream\n${pageStream}endstream`);
  offsets[5] = byteLength;
  appendText(`5 0 obj\n<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${imageBytes.length} >>\nstream\n`);
  append(imageBytes);
  appendText("\nendstream\nendobj\n");
  const xrefOffset = byteLength;
  appendText("xref\n0 6\n0000000000 65535 f \n");
  for (let i = 1; i <= 5; i += 1) appendText(`${String(offsets[i]).padStart(10, "0")} 00000 n \n`);
  appendText(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`);
  const pdfBytes = new Uint8Array(byteLength);
  let cursor = 0;
  chunks.forEach((chunk) => { pdfBytes.set(chunk, cursor); cursor += chunk.length; });
  const url = URL.createObjectURL(new Blob([pdfBytes], { type: "application/pdf" }));
  const link = document.createElement("a");
  link.href = url;
  const safeName = clientName.replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "") || "Greeting";
  link.download = `${safeName}-New-Year-2027.pdf`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// phases: flash -> white -> night -> shake -> open -> offers
export default function NewYear({ name = "Valued Client" }) {
  const [phase, setPhase] = useState("flash");
  const [ready, setReady] = useState(false);
  const [fire, setFire] = useState(0);
  const [greetingAccepted, setGreetingAccepted] = useState(false);
  const giftRef = useRef(null);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase("white"), 1800),
      setTimeout(() => setPhase("night"), 2500),
      setTimeout(() => setReady(true), 6300),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const openGift = () => {
    if (phase !== "night") return;
    setPhase("shake");
    setTimeout(() => {
      setPhase("open");
      setFire((f) => f + 1);
    }, 700);
    setTimeout(() => setPhase("offers"), 3200);
  };

  const night = phase !== "flash" && phase !== "white";
  const offers = phase === "offers";
  const opened = phase === "open" || offers;
  const canTap = ready && phase === "night";

  return (
    <main className={`root p-${phase}`}>
      {phase === "flash" && <div className="flash" aria-hidden="true" />}

      <div className={`sky ${night ? "on" : ""}`} aria-hidden="true">
        <Backdrop />
      </div>

      <section className={`scene ${night ? "on" : ""} ${offers ? "offers-on" : ""} ${greetingAccepted ? "greeting-accepted" : ""}`}>
        <div className="brand" aria-hidden={offers || greetingAccepted}>
          <span className="medal"><img src="/stk-coding-icon.png" alt="STK Coding" /></span>
          <span className="brandName">STK Coding</span>
        </div>

        <header className="hero">
          <p className="to"><span>Dear {name},</span></p>
          <h1>
            <span className="lead">Wishing You A Wonderful Upcoming New Year</span>
            <span className="year">2027</span>
          </h1>
        </header>

        <div ref={giftRef} className={`giftWrap ${night ? "in" : ""}`}>
          <GiftBox open={opened} shake={phase === "shake"} />
        </div>

        {!offers && (
          <button
            type="button"
            className={`openBtn ${canTap ? "show" : ""}`}
            onClick={openGift}
            disabled={!canTap}
          >
            Tap here to open
          </button>
        )}

        {offers && !greetingAccepted && (
          <>
            <div className="wishes">
              <span className="wishOrnament" aria-hidden="true">✦</span>
              <p className="offersIntro">A New Year wish for you</p>
              <h2>May 2027 bring your business new heights.</h2>
              <p className="wishCopy">
                May the year ahead be filled with fresh opportunities, meaningful connections,
                and success in everything you build. Thank you for letting us be part of your journey.
              </p>
              <p className="wishSignoff">Wishing you and your team a bright and prosperous New Year.</p>
            </div>
            <footer className="foot">
              With warm wishes, STK Coding
              <button
                type="button"
                className="acceptGreeting"
                onClick={() => {
                  setGreetingAccepted(true);
                  setFire((count) => count + 1);
                }}
              >
                {greetingAccepted ? "Thank you for accepting our greetings!" : "Click here to accept our greetings"}
              </button>
            </footer>
          </>
        )}
        {offers && greetingAccepted && (
          <>
            <div className="acceptedOfferStack">
              <div className="acceptedOfferIcons" aria-label="Android, iOS, web and video services">
                <span className="acceptedOfferIcon" title="Android">
                  <svg viewBox="0 0 48 48" aria-hidden="true">
                    <path d="M15 18h18a8 8 0 0 1 8 8v13H7V26a8 8 0 0 1 8-8Z" fill="currentColor" />
                    <circle cx="18" cy="27" r="2" fill="#1a1538" />
                    <circle cx="30" cy="27" r="2" fill="#1a1538" />
                    <path d="M16 18 12 10M32 18l4-8M11 29v12M37 29v12" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                  <small>Android</small>
                </span>
                <span className="acceptedOfferIcon" title="iOS">
                  <svg viewBox="0 0 48 48" aria-hidden="true">
                    <path d="M31 25c0-5 4-7 4-7-2-3-6-4-8-4-4 0-6 2-8 2s-5-2-8-2c-5 1-8 6-8 11 0 9 7 17 11 17 3 0 4-2 7-2s4 2 7 2c4 0 8-6 10-10-7-3-7-7-7-7ZM27 11c2-3 2-7 0-9-3 0-6 2-7 5-1 2-1 5 1 7 2 0 4-1 6-3Z" fill="currentColor" transform="translate(7 3) scale(.82)" />
                  </svg>
                  <small>iOS</small>
                </span>
                <span className="acceptedOfferIcon" title="Web">
                  <svg viewBox="0 0 48 48" aria-hidden="true">
                    <circle cx="24" cy="24" r="18" fill="none" stroke="currentColor" strokeWidth="3" />
                    <path d="M6 24h36M24 6c5 5 7 11 7 18s-2 13-7 18M24 6c-5 5-7 11-7 18s2 13 7 18" fill="none" stroke="currentColor" strokeWidth="3" />
                  </svg>
                  <small>Web</small>
                </span>
                <span className="acceptedOfferIcon" title="Video">
                  <svg viewBox="0 0 48 48" aria-hidden="true">
                    <rect x="5" y="11" width="28" height="26" rx="5" fill="none" stroke="currentColor" strokeWidth="3" />
                    <path d="m33 20 10-6v20l-10-6Z" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
                    <path d="m17 19 9 5-9 5Z" fill="currentColor" />
                  </svg>
                  <small>Video</small>
                </span>
              </div>
              <div className="acceptedOfferTicker" aria-label="Current STK Coding offers">
                <div className="acceptedOfferTrack">
                  {[0, 1].map((copy) => (
                    <div className="acceptedOfferGroup" aria-hidden={copy === 1 ? "true" : undefined} key={copy}>
                      <span>Website Design <strong>₹1,999</strong></span>
                      <b>✦</b>
                      <span>Software Development <strong>₹2,999</strong></span>
                      <b>✦</b>
                      <span>Mobile App <strong>₹3,999</strong></span>
                      <b>✦</b>
                      <span>AI Video Ads <strong>₹999</strong></span>
                      <b>✦</b>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <article className="acceptedCard" aria-live="polite">
              <span className="acceptedFlower flowerLeft" aria-hidden="true">✿</span>
              <span className="acceptedFlower flowerRight" aria-hidden="true">✿</span>
              <img className="acceptedLogo" src="/stk-coading-logo.PNG" alt="STK Coding" />
              <p className="acceptedEyebrow">A heartfelt New Year wish</p>
              <div className="acceptedDivider" aria-hidden="true"><span>✦</span></div>
              <h2>Happy New Year</h2>
              <p className="acceptedYear">2027</p>
              <p className="acceptedMessage">
                May this New Year bring <strong>{name}</strong> continued growth,
                loyal customers, and many wonderful journeys ahead.
              </p>
              <p className="acceptedThanks">Thank you for being part of our journey. Wishing your team prosperity and success in the year ahead.</p>
              <p className="acceptedSignature">With warm wishes, STK Coding</p>
              <button type="button" className="downloadGreeting" onClick={() => downloadGreetingPdf(name)}>
                Download greeting card PDF
              </button>
            </article>
          </>
        )}
      </section>

      <Crackers fire={fire} originRef={giftRef} />
    </main>
  );
}

