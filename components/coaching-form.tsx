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
          consent: fd.get("consent") === "on",
          joinEmailList: fd.get("joinEmailList") === "on",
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
        <h3>Request received</h3>
        <p>Thanks for asking about coaching. Chris will follow up about an intro call.</p>
        <button className="textlink" onClick={() => setStatus("idle")}>
          Send another request
        </button>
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
          Location / format
          <select name="format" required defaultValue="">
            <option value="" disabled>
              Choose one
            </option>
            <option>Greater Boston</option>
            <option>Online</option>
          </select>
        </label>
        <label className="full">
          What are you looking for help with?
          <textarea name="help" required maxLength={1200} rows={4} placeholder="Day-to-day keto practice, meal planning, accountability, or something else." />
        </label>
      </div>
      <div className="trap" aria-hidden="true">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="consent">
        <input type="checkbox" name="consent" required /> I agree to be contacted about this coaching request. Please do not include medical information.
      </label>
      <label className="consent">
        <input type="checkbox" name="joinEmailList" /> Also join the Boston Keto Community email list
      </label>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <button className="button submit" type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Sending…" : "Request a coaching intro call"}
      </button>
    </form>
  );
}
