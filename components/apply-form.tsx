"use client";

import { useState, type FormEvent } from "react";
import { applyParticipation, applyRoles } from "@/lib/apply";

export function ApplyForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    const form = e.currentTarget;
    const fd = new FormData(form);
    const participation = fd.getAll("participation").map(String);
    if (participation.length === 0) {
      setError("Please choose at least one way you would like to participate.");
      setStatus("error");
      return;
    }
    const values = {
      name: fd.get("name"),
      email: fd.get("email"),
      neighborhood: fd.get("neighborhood"),
      role: fd.get("role"),
      participation,
      reason: fd.get("reason"),
      consent: fd.get("consent") === "on",
      joinEmailList: fd.get("joinEmailList") === "on",
      website: fd.get("website"),
    };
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
        <h3>Welcome — we received your note</h3>
        <p>Thanks for joining Boston Keto Community. We will be in touch as gatherings, meals, and ways to help take shape.</p>
        <button className="textlink" onClick={() => setStatus("idle")}>
          Submit another response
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
        <label className="full">
          Role / background
          <select name="role" required defaultValue="">
            <option value="" disabled>
              Choose one
            </option>
            {applyRoles.map((role) => (
              <option key={role}>{role}</option>
            ))}
          </select>
        </label>
        <fieldset className="full check-group">
          <legend>How would you like to participate?</legend>
          {applyParticipation.map((item) => (
            <label className="consent" key={item}>
              <input type="checkbox" name="participation" value={item} /> {item}
            </label>
          ))}
        </fieldset>
        <label className="full">
          What brings you here, or how would you like to get involved?
          <textarea name="reason" required maxLength={800} rows={3} placeholder="A short note is enough. Please do not include medical information." />
        </label>
      </div>
      <div className="trap" aria-hidden="true">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="consent">
        <input type="checkbox" name="consent" required /> I agree to be contacted about Boston Keto Community. My response will be used by the organizer and will not be posted publicly.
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
        {status === "loading" ? "Submitting…" : "Apply to join"}
      </button>
      <p className="small-note">Please do not include medical information.</p>
    </form>
  );
}
