import type { Metadata } from "next";
import { CoachingForm } from "@/components/coaching-form";

export const metadata: Metadata = {
  title: "Keto and Metabolic Health Coaching | Boston Keto Community",
  description:
    "Keto and Metabolic Health Coaching for Chronic Illness and High Performance with Chris James. Mood stability, focus, concentration, clarity, and consistent energy.",
  alternates: { canonical: "/coaching" },
};

export default function CoachingPage() {
  return (
    <main>
      <section className="page-hero coaching-hero">
        <h1>Keto and Metabolic Health Coaching for Chronic Illness and High Performance</h1>
        <p className="intro">Mood stability, focus, concentration, clarity, and consistent energy.</p>
      </section>

      <section className="section how">
        <h2>Who it’s for</h2>
        <div>
          <p>
            People navigating chronic illness who want steadier days, and people who want to perform with more consistent energy, focus, and clarity.
          </p>
          <p>
            The work is practical day-to-day execution: food sourcing, meal routines, tracking what matters, and accountability when life gets busy.
          </p>
        </div>
      </section>

      <section className="section how">
        <h2>My background &amp; story</h2>
        <div>
          <p>
            I suffered from multiple brain and nervous system disorders, including chronic severe migraines, MCAS, attention deficit, episodic depression, and CPTSD. A therapeutic ketogenic diet and other metabolic therapies were critical to my recovery. They helped me rebuild mood stability, focus, clarity, and consistent energy, and that experience led me to start coaching others in ketogenic and metabolic health.
          </p>
          <p>
            I have more than five years of one-on-one coaching experience, starting with skiing and mountain biking, then writing, then wealth and investing. In all of these fields, I helped people set clear goals, make practical plans, and follow through, and I bring that same experience to my coaching now.
          </p>
        </div>
      </section>

      <section className="section how">
        <h2>What we work on</h2>
        <div>
          <ul className="work-list">
            <li>Getting into and staying with a ketogenic or metabolic approach in real life.</li>
            <li>Food sourcing, meal prep, and local options.</li>
            <li>Tracking energy, mood, focus, clarity, and headaches.</li>
            <li>Weekly accountability so the plan holds up in a busy week.</li>
          </ul>
          <p className="coaching-meals-link">
            Working together can include matching you with a vetted local chef or meal-prep cook through our <a className="inline-link" href="/meals#custom-meals">Custom Keto Meal Service</a>. When you need clinical guidance or help with therapeutic ketogenic ratios, I can connect you with an outside keto nutritionist or psychiatrist.
          </p>
        </div>
      </section>

      <section className="section submit-block" id="inquire">
        <div>
          <h2>Inquire for availability</h2>
          <p>Share a few details, then book a free intro call.</p>
        </div>
        <div className="form-card">
          <CoachingForm />
        </div>
      </section>
    </main>
  );
}
