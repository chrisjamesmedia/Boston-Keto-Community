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
          firstName: "",
          consent: true,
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
      <div className="hero-signup-success" role="status">
        <p>You’re on the email list. We’ll send occasional notes on Boston events, dinners, and local meals.</p>
        <button className="textlink hero-reset" type="button" onClick={() => setStatus("idle")}>
          Add another email
        </button>
      </div>
    );
  }

  return (
    <form className="hero-signup" onSubmit={submit} aria-label="Join the email list">
      <div className="hero-signup-row">
        <label className="sr-only" htmlFor="hero-email">
          Email address
        </label>
        <input
          id="hero-email"
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          placeholder="Enter your email"
        />
        <div className="trap" aria-hidden="true">
          <input name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <button className="button" type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Joining…" : "Join the email list"}
        </button>
      </div>
      {error && (
        <p className="hero-signup-error" role="alert">
          {error}
        </p>
      )}
      <p className="hero-signup-note">Occasional updates on Boston keto events, community dinners, and local meals.</p>
    </form>
  );
}
