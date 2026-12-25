"use client";
import { useEffect, useState } from "react";
import Backdrop from "./Backdrop";
import { BUSINESS, WHATSAPP_MESSAGE } from "../data/config";
import { makeCode, cleanNumber } from "../lib/wish";

export default function SenderHome() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [last, setLast] = useState(null);
  const [copied, setCopied] = useState(false);

  const [canPick, setCanPick] = useState(false);

  // The contact picker exists only in some mobile browsers (mainly Chrome on Android).
  useEffect(() => {
    setCanPick("contacts" in navigator && "ContactsManager" in window);
  }, []);

  const pickContact = async () => {
    try {
      const [contact] = await navigator.contacts.select(["name", "tel"], { multiple: false });
      if (!contact) return;
      setName((contact.name?.[0] || "").slice(0, 40));
      const number = cleanNumber(contact.tel?.[0] || "", BUSINESS.defaultCountryCode);
      const cc = BUSINESS.defaultCountryCode;
      setPhone(number.length === cc.length + 10 && number.startsWith(cc) ? number.slice(cc.length) : number);
      setError("");
    } catch {
      setError("Couldn't open contacts. Please type the details instead.");
    }
  };

  const waLink = (number, link, clientName) => {
    const text = WHATSAPP_MESSAGE.replace("{name}", clientName).replace("{link}", link);
    return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
  };

  const send = (e) => {
    e.preventDefault();
    const clientName = name.trim().replace(/\s+/g, " ");
    const number = cleanNumber(phone, BUSINESS.defaultCountryCode);
    if (clientName.length < 2) return setError("Please enter the client's name.");
    if (number.length < 11 || number.length > 15) return setError("Please enter a valid WhatsApp number (10 digits, or with country code).");
    setError("");

    const link = `${window.location.origin}/w/${makeCode(clientName)}`;
    const wa = waLink(number, link, clientName);
    const entry = { name: clientName, number, link, wa, at: Date.now() };

    window.open(wa, "_blank", "noopener");
    setLast(entry);
    setCopied(false);
    setName("");
    setPhone("");
  };

  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  return (
    <main className="home">
      <div className="sky on" aria-hidden="true"><Backdrop /></div>

      <section className="homeScene">
        <div className="homeBrand">
          <span className="medal"><img src="/stk-coding-icon.png" alt="STK Coding" /></span>
          <p>{BUSINESS.name}</p>
        </div>

        <h1 className="homeTitle">
          <span className="lead">New Year Wish Sender</span>
          <span className="year">2027</span>
        </h1>
        <p className="homeSub">Enter your client's details. We'll open WhatsApp with a unique gift link made just for them.</p>

        <form className="sendCard" onSubmit={send} noValidate>
          <span className="cardCorner tl" aria-hidden="true">✦</span>
          <span className="cardCorner tr" aria-hidden="true">✦</span>

          {canPick && (
            <button type="button" className="pickBtn" onClick={pickContact}>
              Choose from contacts
            </button>
          )}

          <label className="field">
            <span>Client name</span>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Nilanchal Moters" maxLength={40} autoComplete="off" />
          </label>

          <label className="field">
            <span>WhatsApp number</span>
            <div className="phoneRow">
              <i>+{BUSINESS.defaultCountryCode}</i>
              <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="98765 43210" inputMode="tel" autoComplete="off" />
            </div>
          </label>

          {error && <p className="formError" role="alert">{error}</p>}

          <button type="submit" className="sendBtn">
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.9 5-1.3A10 10 0 1 0 12 2Zm5.2 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8 0-1.3.7-2 1-2.2.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.8-.1 1.4Z" /></svg>
            Send on WhatsApp
          </button>
        </form>

        {last && (
          <div className="sentBox" aria-live="polite">
            <p>✅ WhatsApp opened for <strong>{last.name}</strong>. If it didn't open, use these:</p>
            <code>{last.link}</code>
            <div className="sentActions">
              <a href={last.wa} target="_blank" rel="noopener noreferrer">Open WhatsApp again</a>
              <button type="button" onClick={() => copy(last.link)}>{copied ? "Copied!" : "Copy link"}</button>
              <a href={last.link} target="_blank" rel="noopener noreferrer">Preview</a>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
