import type { Metadata } from "next";
import { CustomMealsForm } from "@/components/custom-meals-form";
import { mealPartners } from "@/lib/meals";

export const metadata: Metadata = {
  title: "Custom Keto Meal Service and Meal Partners | Boston Keto Community",
  description:
    "Build a sustainable ketogenic or metabolic meal setup wherever you live, with help from a keto nutritionist and a personal chef or meal-prep cook. Explore vetted meal partners for Greater Boston and Massachusetts.",
  alternates: { canonical: "/meals" },
};

export default function MealsPage() {
  return (
    <main>
      <section className="custom-meals" id="custom-meals">
        <div className="custom-meals-inner">
          <div className="custom-meals-copy">
            <h1>Custom Keto Meal Service</h1>
            <p>
              We help you build a sustainable ketogenic or metabolic meal setup wherever you live. We coordinate a vetted keto nutritionist when needed and match you with a personal chef or meal-prep cook tailored to your goals and dietary needs.
            </p>
            <p>
              You can use this service on its own or pair it directly with <a href="/coaching">1:1 coaching</a>.
            </p>
          </div>
          <div className="form-card custom-meals-form">
            <CustomMealsForm />
          </div>
          <img
            className="custom-meals-photo"
            src="/images/keto-meal.svg"
            alt="Whole-food ketogenic meal with seared wild salmon, avocado, roasted broccolini, and arugula salad"
            width={1200}
            height={675}
          />
        </div>
      </section>
      <section className="section" id="meal-partners">
        <h2>Vetted Meal Partners</h2>
        <p className="section-lead">
          Three vetted partners for ketogenic meals, personal-chef meal prep, and grass-fed meat around Greater Boston and Massachusetts.
        </p>
        <div className="card-list compact">
          {mealPartners.map((listing) => (
            <article className="info-card" key={listing.id}>
              <h3>{listing.name}</h3>
              <div className="card-meta">
                <span className="pill">{listing.category}</span>
                <span className="pill">{listing.location}</span>
              </div>
              <p>{listing.summary}</p>
              <a className="secondary" href={listing.href} target="_blank" rel="noreferrer">
                {listing.hrefLabel}
              </a>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
