import type { Metadata } from "next";
import { CoachingForm } from "@/components/coaching-form";

export const metadata: Metadata = {
  title: "Coaching | Boston Keto Community",
  description:
    "1:1 ketogenic and metabolic therapy coaching with Chris James in Greater Boston and online.",
  alternates: { canonical: "/coaching" },
};

export default function CoachingPage() {
  return (
    <main>
      <section className="page-hero">
        <h1>1:1 keto and metabolic therapy coaching</h1>
        <p className="intro">
          Work directly with Chris James on the day-to-day practice of ketogenic and metabolic therapies, in Greater Boston or online.
        </p>
      </section>
      <section className="section how">
        <h2>What coaching covers</h2>
        <div>
          <p>
            Coaching is practical support for putting ketogenic and metabolic therapy into everyday life. Sessions can cover grocery and meal planning, building workable habits, troubleshooting adherence when routines slip, and staying accountable between check-ins.
          </p>
          <p>
            Chris can also help you connect with local and online community support, including Boston Keto Community events and peer resources.
          </p>
        </div>
      </section>
      <section className="section submit-block" id="request-coaching">
        <div>
          <h2>Request a coaching intro call</h2>
          <p>Share a few details and Chris will follow up about a first conversation.</p>
        </div>
        <div className="form-card">
          <CoachingForm />
        </div>
      </section>
    </main>
  );
}
