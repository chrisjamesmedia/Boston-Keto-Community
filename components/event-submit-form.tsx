"use client";

import { useState, type FormEvent } from "react";

export function EventSubmitForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    const fd = new FormData(e.currentTarget);
    try {
      const r = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(fd), consent: fd.get("consent") === "on" }),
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
        <h3>Event submitted</h3>
        <p>Thanks. We will review the listing before it appears on the calendar.</p>
        <button className="textlink" onClick={() => setStatus("idle")}>
          Submit another event
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit}>
      <div className="fields">
        <label>
          Your name
          <input name="name" required maxLength={120} autoComplete="name" />
        </label>
        <label>
          Email
          <input name="email" type="email" required maxLength={254} autoComplete="email" />
        </label>
        <label className="full">
          Event title
          <input name="title" required maxLength={160} />
        </label>
        <label>
          Host or organizer
          <input name="host" required maxLength={120} />
        </label>
        <label>
          Format
          <select name="format" defaultValue="Online">
            <option>In-person</option>
            <option>Online</option>
            <option>Hybrid</option>
          </select>
        </label>
        <label>
          Date and time (optional)
          <input name="startsAt" maxLength={40} placeholder="YYYY-MM-DD or leave blank" />
        </label>
        <label>
          Location
          <input name="location" required maxLength={160} placeholder="Boston, MA or Online" />
        </label>
        <label className="full">
          Public event URL (optional)
          <input name="url" type="url" maxLength={300} placeholder="https://" />
        </label>
        <label className="full">
          Details
          <textarea name="details" required maxLength={1500} rows={4} placeholder="What is the event, who is it for, and where can people confirm details?" />
        </label>
      </div>
      <div className="trap" aria-hidden="true">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="consent">
        <input type="checkbox" name="consent" required /> I agree to be contacted about this submission. Please do not include medical information.
      </label>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <button className="button submit" type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Submitting…" : "Submit an event"}
      </button>
    </form>
  );
}
