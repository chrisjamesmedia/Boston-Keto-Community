import type { Metadata } from "next";
import { DirectorySubmitForm } from "@/components/directory-submit-form";
import { featuredMealPartner, greaterBostonMealGuide } from "@/lib/meals";

export const metadata: Metadata = {
  title: "Keto Meals & Dining | Boston Keto Community",
  description:
    "A Greater Boston guide to keto meal prep, bakeries, butchers, and dining out, plus Dad’s Keto Kitchen in Worcester.",
  alternates: { canonical: "/meals" },
};

function MealCard({
  listing,
  featured = false,
}: {
  listing: typeof featuredMealPartner;
  featured?: boolean;
}) {
  return (
    <article className={featured ? "info-card featured-card" : "info-card"}>
      <h2>{listing.name}</h2>
      <div className="card-meta">
        <span className="pill">{listing.category}</span>
        <span className="pill">{listing.location}</span>
      </div>
      <p>{listing.summary}</p>
      <a className="secondary" href={listing.href} target="_blank" rel="noreferrer">
        {listing.hrefLabel}
      </a>
    </article>
  );
}

export default function MealsPage() {
  return (
    <main>
      <section className="page-hero">
        <h1>Keto meals and dining around Boston</h1>
        <p className="intro">
          A practical guide to meal prep, bakeries, butchers, and dining out around Greater Boston.
        </p>
      </section>
      <section className="meals-banner">
        <img
          src="/images/keto-meal.svg"
          alt="Whole-food ketogenic meal with seared wild salmon, avocado, roasted broccolini, and arugula salad"
          width={1200}
          height={675}
        />
      </section>
      <section className="section">
        <div className="preview-head">
          <h2>Featured partner</h2>
        </div>
        <MealCard listing={featuredMealPartner} featured />
      </section>
      <section className="section">
        <div className="preview-head">
          <h2>Greater Boston dining and meal prep</h2>
        </div>
        <p className="section-lead">
          Eight open spots that can make keto eating easier around Boston, from weekly meal prep to a butcher counter or a night out.
        </p>
        <div className="card-list meals-guide">
          {greaterBostonMealGuide.map((listing) => (
            <MealCard listing={listing} key={listing.id} />
          ))}
        </div>
      </section>
      <section className="section submit-block" id="suggest-meal">
        <div>
          <h2>Suggest a meal provider or chef</h2>
          <p>Suggestions use the same directory review flow and stay pending until they are checked.</p>
        </div>
        <div className="form-card">
          <DirectorySubmitForm kind="meal" />
        </div>
      </section>
    </main>
  );
}
