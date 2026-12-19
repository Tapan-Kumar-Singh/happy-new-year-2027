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
  ctx.fillText("With warm wishes, TS Digital Solution", 637, 1485);
  ctx.fillStyle = "#101735";
  ctx.fillRect(80, 1650, 1115, 75);
  ctx.strokeStyle = "#5d5270";
  ctx.lineWidth = 2;
  ctx.strokeRect(80, 1650, 1115, 75);
  ctx.fillStyle = "#f7f4ee";
  ctx.fillRect(98, 1660, 155, 55);
  const logoScale = Math.min(140 / logo.width, 44 / logo.height);
  const logoWidth = logo.width * logoScale;
  const logoHeight = logo.height * logoScale;
  ctx.drawImage(logo, 105 + (140 - logoWidth) / 2, 1665 + (44 - logoHeight) / 2, logoWidth, logoHeight);
  ctx.strokeStyle = "#f2c65c";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(275, 1660);
  ctx.lineTo(275, 1715);
  ctx.stroke();
  const services = [
    ["Website", "web"],
    ["Custom Software", "code"],
    ["Mobile App", "mobile"],
    ["Automation", "gear"],
    ["AI Video Ads", "spark"],
  ];
  const serviceStart = 290;
  const serviceCellWidth = 175;
  const serviceIconY = 1678;
  const serviceTextY = 1705;
  services.forEach(([label, type], index) => {
    const centerX = serviceStart + serviceCellWidth * (index + 0.5);
    const iconX = centerX - 12;
    const iconY = serviceIconY;
    ctx.strokeStyle = "#f2c65c";
    ctx.fillStyle = "#f2c65c";
    ctx.lineWidth = 2.2;
    if (type === "web") {
      ctx.strokeRect(iconX + 1, iconY - 10, 22, 15);
      ctx.beginPath(); ctx.moveTo(iconX - 1, iconY + 8); ctx.lineTo(iconX + 25, iconY + 8); ctx.stroke();
    } else if (type === "code") {
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = "bold 25px monospace";
      ctx.fillText("{ }", centerX, iconY);
    } else if (type === "mobile") {
      ctx.strokeRect(iconX + 5, iconY - 13, 14, 27);
      ctx.beginPath(); ctx.arc(iconX + 12, iconY + 9, 1, 0, Math.PI * 2); ctx.fill();
    } else if (type === "gear") {
      ctx.beginPath(); ctx.arc(centerX, iconY, 8, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(centerX, iconY, 2.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(centerX, iconY - 13); ctx.lineTo(centerX, iconY - 9); ctx.moveTo(centerX, iconY + 9); ctx.lineTo(centerX, iconY + 13); ctx.moveTo(centerX - 13, iconY); ctx.lineTo(centerX - 9, iconY); ctx.moveTo(centerX + 9, iconY); ctx.lineTo(centerX + 13, iconY); ctx.stroke();
    } else if (type === "spark") {
      ctx.beginPath(); ctx.moveTo(centerX, iconY - 14); ctx.lineTo(centerX + 3, iconY - 4); ctx.lineTo(centerX + 13, iconY); ctx.lineTo(centerX + 3, iconY + 4); ctx.lineTo(centerX, iconY + 14); ctx.lineTo(centerX - 3, iconY + 4); ctx.lineTo(centerX - 13, iconY); ctx.lineTo(centerX - 3, iconY - 4); ctx.closePath(); ctx.fill();
    }
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#fff4d3";
    let labelFontSize = 17;
    ctx.font = `${labelFontSize}px Georgia, serif`;
    while (ctx.measureText(label).width > serviceCellWidth - 12 && labelFontSize > 14) {
      labelFontSize -= 1;
      ctx.font = `${labelFontSize}px Georgia, serif`;
    }
    ctx.fillText(label, centerX, serviceTextY);
  });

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
        {greetingAccepted && (
          <a className="goHome" href="/" aria-label="Go to Home">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 10.8 12 3l9 7.8v9.7a1.5 1.5 0 0 1-1.5 1.5H15v-7H9v7H4.5A1.5 1.5 0 0 1 3 20.5v-9.7Z" />
            </svg>
            <span>Go to Home</span>
          </a>
        )}
        {greetingAccepted && (
          <a className="businessOfferFloating" href="/gift-and-offer">
            Explore Newyear offer for your business
          </a>
        )}
        <div className="brand" aria-hidden={offers || greetingAccepted}>
          <span className="medal"><img src="/stk-coding-icon.png" alt="TS Digital Solution" /></span>
          <span className="brandName">TS Digital Solution</span>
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
              With warm wishes, TS Digital Solution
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
          <article className="acceptedCard" aria-live="polite">
            <span className="acceptedFlower flowerLeft" aria-hidden="true">✿</span>
            <span className="acceptedFlower flowerRight" aria-hidden="true">✿</span>
            <img className="acceptedLogo" src="/stk-coading-logo.PNG" alt="TS Digital Solution" />
            <p className="acceptedEyebrow">A heartfelt New Year wish</p>
            <div className="acceptedDivider" aria-hidden="true"><span>✦</span></div>
            <h2>Happy New Year</h2>
            <p className="acceptedYear">2027</p>
            <p className="acceptedMessage">
              May this New Year bring <strong>{name}</strong> continued growth,
              loyal customers, and many wonderful journeys ahead.
            </p>
            <p className="acceptedThanks">Thank you for being part of our journey. Wishing your team prosperity and success in the year ahead.</p>
            <p className="acceptedSignature">With warm wishes, TS Digital Solution</p>
            <button type="button" className="downloadGreeting" onClick={() => downloadGreetingPdf(name)}>
              Download greeting card PDF
            </button>
          </article>
        )}
      </section>

      <Crackers fire={fire} originRef={giftRef} />
    </main>
  );
}

