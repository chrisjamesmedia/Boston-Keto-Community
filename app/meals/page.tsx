import type { Metadata } from "next";
import { mealPartners } from "@/lib/meals";

export const metadata: Metadata = {
  title: "Meal Partners | Boston Keto Community",
  description:
    "Vetted keto meal partners for Greater Boston and Massachusetts: Dad’s Keto Kitchen, Natasha Wellness, and Walden Local Meat Co.",
  alternates: { canonical: "/meals" },
};

export default function MealsPage() {
  return (
    <main>
      <section className="page-hero meals-hero">
        <div className="meals-hero-inner">
          <div>
            <h1>Meal Partners</h1>
            <p className="intro">
              Three vetted partners for ketogenic meals, personal-chef meal prep, and grass-fed meat around Greater Boston and Massachusetts.
            </p>
          </div>
          <img
            src="/images/keto-meal.svg"
            alt="Whole-food ketogenic meal with seared wild salmon, avocado, roasted broccolini, and arugula salad"
            width={1200}
            height={675}
          />
        </div>
      </section>
      <section className="section">
        <div className="card-list compact">
          {mealPartners.map((listing) => (
            <article className="info-card" key={listing.id}>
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
          ))}
        </div>
      </section>
    </main>
  );
}
