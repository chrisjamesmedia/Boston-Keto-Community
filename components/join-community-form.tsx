"use client";

import { useState, type FormEvent } from "react";

export function JoinCommunityForm() {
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
          kind: "join",
          name: fd.get("name"),
          email: fd.get("email"),
          neighborhood: fd.get("neighborhood"),
          reason: fd.get("reason"),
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
      <div className="form-card success join-success" role="status">
        <h3>Welcome to Boston Keto Community!</h3>
        <p>
          You’re now on the newsletter and our local member list. Once we reach a critical mass of Greater Boston members, we’ll email you an invitation to the private WhatsApp group and share the Luma meetup calendar.
        </p>
      </div>
    );
  }

  return (
    <form className="form-card join-form" onSubmit={submit} aria-label="Join Boston Keto Community">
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
          Neighborhood / town
          <input
            name="neighborhood"
            required
            maxLength={120}
            autoComplete="address-level2"
            placeholder="Somerville, Back Bay, Newton, Online…"
          />
        </label>
        <label className="full">
          What brings you here? <span className="optional">(optional)</span>
          <textarea
            name="reason"
            maxLength={800}
            rows={2}
            placeholder="Migraines, mood and mental health, energy, local dinners, finding a chef…"
          />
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
        {status === "loading" ? "Joining…" : "Join Boston Keto Community"}
      </button>
    </form>
  );
}
