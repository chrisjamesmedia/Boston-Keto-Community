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
    try {
      const r = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fd.get("name"),
          email: fd.get("email"),
          neighborhood: fd.get("neighborhood"),
          note: fd.get("note"),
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
        <h3>You’re on the dinner list</h3>
        <p>Thanks for raising your hand. We’ll reach out when we plan the next Greater Boston keto dinner.</p>
        <button className="textlink" type="button" onClick={() => setStatus("idle")}>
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
          <input name="name" required maxLength={120} autoComplete="name" />
        </label>
        <label>
          Email
          <input name="email" type="email" required maxLength={254} autoComplete="email" />
        </label>
        <label className="full">
          Neighborhood or city
          <input name="neighborhood" required maxLength={120} placeholder="e.g., Somerville, Back Bay, Cambridge" />
        </label>
        <label className="full">
          Note (optional)
          <textarea
            name="note"
            maxLength={800}
            rows={3}
            placeholder="Best nights of the week, neighborhood preferences, or if you’d like to help host. Please do not include medical information."
          />
        </label>
      </div>
      <div className="trap" aria-hidden="true">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="consent">
        <input type="checkbox" name="consent" required /> I agree to be contacted about Boston Keto Community dinners.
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
        {status === "loading" ? "Submitting…" : "Join the dinner list"}
      </button>
      <p className="small-note">Please do not include medical information.</p>
    </form>
  );
}
