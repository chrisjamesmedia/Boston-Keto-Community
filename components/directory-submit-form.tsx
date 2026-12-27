"use client";

import { useState, type FormEvent } from "react";

type DirectorySubmitFormProps = {
  kind: "provider" | "meal";
  heading?: string;
};

export function DirectorySubmitForm({ kind, heading }: DirectorySubmitFormProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const meal = kind === "meal";

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    const fd = new FormData(e.currentTarget);
    try {
      const r = await fetch("/api/directory", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(fd),
          kind,
          category: meal ? "Meal Providers" : fd.get("category"),
          consent: fd.get("consent") === "on",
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
        <h3>Suggestion received</h3>
        <p>Thanks. Community-suggested listings stay pending review and are not published automatically.</p>
        <button className="textlink" onClick={() => setStatus("idle")}>
          Suggest another listing
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit}>
      {heading ? <h3 className="form-heading">{heading}</h3> : null}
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
          {meal ? "Meal provider or chef" : "Listing name"}
          <input name="listingName" required maxLength={160} />
        </label>
        {!meal && (
          <label>
            Category
            <select name="category" defaultValue="Community Resources">
              <option>Clinicians</option>
              <option>Dietitians</option>
              <option>Coaches</option>
              <option>Community Resources</option>
              <option>Meal Providers</option>
            </select>
          </label>
        )}
        <label className={meal ? "full" : undefined}>
          Location
          <input name="location" required maxLength={160} placeholder="Boston, MA or Online" />
        </label>
        <label className="full">
          Public website (optional)
          <input name="url" type="url" maxLength={300} placeholder="https://" />
        </label>
        <label className="full">
          Focus
          <textarea name="focus" required maxLength={500} rows={3} placeholder="What does this listing offer?" />
        </label>
        <label className="full">
          Notes (optional)
          <textarea name="notes" maxLength={1500} rows={3} />
        </label>
      </div>
      <div className="trap" aria-hidden="true">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="consent">
        <input type="checkbox" name="consent" required /> I agree to be contacted about this suggestion. Listings are informational and are not endorsements.
      </label>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <button className="button submit" type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Submitting…" : meal ? "Suggest a meal provider or chef" : "Suggest a listing"}
      </button>
    </form>
  );
}
