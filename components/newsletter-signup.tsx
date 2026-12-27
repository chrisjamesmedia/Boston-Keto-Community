"use client";

import { useState, type FormEvent } from "react";

export function NewsletterSignup() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    const fd = new FormData(e.currentTarget);
    try {
      const r = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: fd.get("email"),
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

  return (
    <section className="newsletter" id="email-list">
      <div className="newsletter-inner">
        <div>
          <h2>Join the email list</h2>
          <p>
            Get notes on upcoming Boston and online events, community dinners, local meals, and new resources.
          </p>
        </div>
        <div className="form-card">
          {status === "success" ? (
            <div className="success" role="status">
              <h3>You are on the list</h3>
              <p>Thanks for signing up. We will share community updates by email.</p>
              <button className="textlink" type="button" onClick={() => setStatus("idle")}>
                Add another email
              </button>
            </div>
          ) : (
            <form onSubmit={submit}>
              <div className="fields">
                <label className="full">
                  Email
                  <input name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@example.com" />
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
                {status === "loading" ? "Signing up…" : "Join the email list"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
