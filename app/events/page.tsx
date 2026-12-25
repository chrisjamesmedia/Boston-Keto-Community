import type { Metadata } from "next";
import { EventSubmitForm } from "@/components/event-submit-form";
import { EventsBrowser } from "./events-browser";

export const metadata: Metadata = {
  title: "Events | Boston Keto Community",
  description:
    "Curated Boston and online keto and metabolic therapy events from public host pages, plus a form to submit a community event for review.",
  alternates: { canonical: "/events" },
};

export default function EventsPage() {
  return (
    <main>
      <section className="page-hero">
        <p className="eyebrow">Collective calendar</p>
        <h1>Boston and online keto events</h1>
        <p className="intro">
          A curated list of public keto and metabolic therapy gatherings. Each listing links to the host’s own page. Boston Keto Community does not claim official partnerships, and dates should be confirmed with the organizer.
        </p>
      </section>
      <section className="section">
        <EventsBrowser />
      </section>
      <section className="section submit-block" id="submit-event">
        <div>
          <h2>Submit an event</h2>
          <p>Know a public Boston or online keto or metabolic therapy event that should be considered for this calendar? Send the details for review.</p>
        </div>
        <div className="form-card">
          <EventSubmitForm />
        </div>
      </section>
    </main>
  );
}
