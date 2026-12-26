"use client";

import { useState, type FormEvent } from "react";

export function ContactForm() {
  const [contactStatus, setContactStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [contactError, setContactError] = useState("");

  async function contact(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setContactStatus("loading");
    setContactError("");
    const fd = new FormData(e.currentTarget);
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(fd), consent: fd.get("consent") === "on" }),
      });
      const j = (await r.json()) as { error?: string };
      if (!r.ok) throw Error(j.error || "Please try again.");
      setContactStatus("success");
    } catch (err) {
      setContactError(err instanceof Error ? err.message : "Please try again.");
      setContactStatus("error");
    }
  }

  if (contactStatus === "success") {
    return (
      <div role="status">
        <h3>Message received</h3>
        <p>Thanks for getting in touch.</p>
        <button className="textlink" onClick={() => setContactStatus("idle")}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={contact}>
      <div className="fields">
        <label>
          Name
          <input name="name" required maxLength={120} autoComplete="name" />
        </label>
        <label>
          Email
          <input name="email" required type="email" maxLength={254} autoComplete="email" />
        </label>
        <label className="full">
          Message
          <textarea name="message" required maxLength={1500} rows={4} />
        </label>
      </div>
      <div className="trap" aria-hidden="true">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="consent">
        <input type="checkbox" name="consent" required /> I agree to be contacted about my message.
      </label>
      {contactError && (
        <p className="error" role="alert">
          {contactError}
        </p>
      )}
      <button className="button submit" disabled={contactStatus === "loading"}>
        {contactStatus === "loading" ? "Sending…" : "Send message"}
      </button>
      <p className="small-note">Please do not include medical information.</p>
    </form>
  );
}
