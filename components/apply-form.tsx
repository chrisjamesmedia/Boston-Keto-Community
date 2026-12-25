"use client";

import { useState, type FormEvent } from "react";

export function ApplyForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    const fd = new FormData(e.currentTarget);
    const values = { ...Object.fromEntries(fd), consent: fd.get("consent") === "on" };
    try {
      const r = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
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
        <h3>Application received</h3>
        <p>Thanks for applying. We will be in touch as the group takes shape.</p>
        <button className="textlink" onClick={() => setStatus("idle")}>
          Submit another application
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit}>
      <div className="fields">
        <label>
          Name
          <input name="name" required maxLength={120} autoComplete="name" placeholder="Full name" />
        </label>
        <label>
          Email
          <input name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@example.com" />
        </label>
        <label className="full">
          Where are you based?
          <input name="neighborhood" required maxLength={120} placeholder="Neighborhood or town" />
        </label>
        <label>
          Meals per week
          <select name="meals" defaultValue="Not sure">
            <option>3–5</option>
            <option>6–10</option>
            <option>11–15</option>
            <option>Not sure</option>
          </select>
        </label>
        <label>
          Interested in community dinners?
          <select name="dinners" defaultValue="Maybe">
            <option>Yes</option>
            <option>Maybe</option>
            <option>No</option>
          </select>
        </label>
        <label className="full">
          What are you interested in?
          <select name="interest">
            <option>Meals and community</option>
            <option>Meals only</option>
            <option>Community only</option>
            <option>Chef or collaborator</option>
          </select>
        </label>
        <label className="full">
          What are you hoping to get out of the collective?
          <textarea name="reason" required maxLength={1000} rows={3} placeholder="Tell us what would make this helpful for you." />
        </label>
        <label className="full">
          Pickup or delivery preferences (optional)
          <input name="availability" maxLength={180} placeholder="Days, times, or delivery interest" />
        </label>
        <label className="full">
          Does sharing actual meal costs work for you?
          <select name="costSharing" defaultValue="Yes">
            <option>Yes</option>
            <option value="I'd like to learn more">I would like to learn more</option>
          </select>
        </label>
      </div>
      <div className="trap" aria-hidden="true">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="consent">
        <input type="checkbox" name="consent" required /> I agree to be contacted about the collective. My application will be used by the organizer and will not be posted publicly.
      </label>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <button className="button submit" type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Submitting…" : "Apply to join"}
      </button>
      <p className="small-note">Please do not include medical information.</p>
    </form>
  );
}
