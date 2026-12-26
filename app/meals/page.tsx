import type { Metadata } from "next";
import { DirectorySubmitForm } from "@/components/directory-submit-form";

export const metadata: Metadata = {
  title: "Keto Meal Providers | Boston Keto Community",
  description:
    "Find ketogenic meals from local and regional partners, including Dad’s Keto Kitchen in Worcester, plus upcoming Greater Boston meal partners.",
  alternates: { canonical: "/meals" },
};

export default function MealsPage() {
  return (
    <main>
      <section className="page-hero">
        <h1>Keto meal providers</h1>
        <p className="intro">
          Discover ketogenic meals from local and regional partners. Listings are informational and are not endorsements.
        </p>
      </section>
      <section className="section">
        <div className="card-list">
          <article className="info-card">
            <div className="card-meta">
              <span className="pill">Dad’s Keto Kitchen</span>
              <span className="pill">Worcester, MA</span>
            </div>
            <h2>Dad’s Keto Kitchen</h2>
            <p>
              119 Shrewsbury St, Worcester, MA. Keto meal prep, bakery, and therapeutic-ratio meals, with Thursday–Saturday pickup and delivery across Central Massachusetts towns. Dad’s is not delivering to Boston yet.
            </p>
            <a className="secondary" href="https://www.dadsketo.com/" target="_blank" rel="noreferrer">
              dadsketo.com
            </a>
          </article>
          <article className="info-card">
            <div className="card-meta">
              <span className="pill">Greater Boston</span>
              <span className="pill">Coming soon</span>
            </div>
            <h2>Upcoming Greater Boston meal partners</h2>
            <p>
              We are gathering local and regional partners who can help people get ketogenic meals closer to Boston. If you cook, deliver, or know a partner we should list, send a suggestion below.
            </p>
            <a className="secondary" href="#suggest-meal">
              Suggest a meal partner
            </a>
          </article>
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
