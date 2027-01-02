"use client";

import { useState, type FormEvent } from "react";

export function CustomMealsForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    const fd = new FormData(e.currentTarget);
    try {
      const r = await fetch("/api/meal-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fd.get("name"),
          email: fd.get("email"),
          location: fd.get("location"),
          dietaryNeeds: fd.get("dietaryNeeds"),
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
        <p>Thanks for reaching out. Book a free intro call to talk through your meals, and Chris will follow up with you.</p>
        <a className="button calendly-cta" href="https://calendly.com/chrisjames3" target="_blank" rel="noreferrer">
          Book a free intro call
        </a>
      </div>
    );
  }

  return (
    <form className="coaching-form" onSubmit={submit}>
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
          Where are you located?
          <input name="location" required maxLength={160} autoComplete="address-level2" placeholder="City and state or country" />
        </label>
        <label className="full">
          Dietary goals &amp; meal needs
          <textarea name="dietaryNeeds" required maxLength={1200} rows={3} />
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
        {status === "loading" ? "Sending…" : "Inquire about custom meals"}
      </button>
    </form>
  );
}
