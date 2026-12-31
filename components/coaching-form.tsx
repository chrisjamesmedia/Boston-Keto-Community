"use client";

import { useState, type FormEvent } from "react";

export function CoachingForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    const fd = new FormData(e.currentTarget);
    try {
      const r = await fetch("/api/coaching", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fd.get("name"),
          email: fd.get("email"),
          format: fd.get("format"),
          help: fd.get("help"),
          website: fd.get("website"),
        }),
      });
      const j = (await r.json()) as { error?: string };
      if (!r.ok) throw Error(j.error || "Please try again.");
      setStatus("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Please try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="success" role="status">
        <h3>Inquiry received</h3>
        <p>Thanks for reaching out. You can book a free intro call now, and Chris will follow up about availability.</p>
        <a className="button calendly-cta" href="https://calendly.com/chrisjames3" target="_blank" rel="noreferrer">
          Book a free intro call
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={submit}>
      <div className="fields">
        <label>
          Name
          <input name="name" required maxLength={120} autoComplete="name" />
        </label>
        <label>
          Email
          <input name="email" type="email" required maxLength={254} autoComplete="email" />
        </label>
        <label className="full">
          What are you hoping to work on?
          <textarea name="help" required maxLength={1200} rows={4} />
        </label>
        <label className="full">
          Where are you based?
          <select name="format" required defaultValue="">
            <option value="" disabled>
              Choose one
            </option>
            <option>Greater Boston</option>
            <option>Online</option>
          </select>
        </label>
      </div>
      <div className="trap" aria-hidden="true">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <button className="button submit" type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Sending…" : "Inquire for availability"}
      </button>
    </form>
  );
}
