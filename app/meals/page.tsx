import type { Metadata } from "next";
import { DirectorySubmitForm } from "@/components/directory-submit-form";

export const metadata: Metadata = {
  title: "Keto Meal Providers | Boston Keto Community",
  description:
    "Keto meal options for Greater Boston, including the Boston Keto Community shared-chef collective in Somerville and Dad’s Keto Kitchen in Worcester.",
  alternates: { canonical: "/meals" },
};

export default function MealsPage() {
  return (
    <main>
      <section className="page-hero">
        <p className="eyebrow">Prepared keto meals</p>
        <h1>Keto meal providers</h1>
        <p className="intro">
          Start with the Boston Keto Community shared-chef collective, or look at other public Massachusetts meal providers. Listings are informational and are not endorsements.
        </p>
      </section>
      <section className="section">
        <div className="card-list">
          <article className="info-card">
            <div className="card-meta">
              <span className="pill">Boston Keto Community</span>
              <span className="pill">Somerville, MA</span>
            </div>
            <h2>Shared-chef collective</h2>
            <p>
              Weekly pickup in Somerville, with a target price under $20 per meal. Founding members join through a sliding-scale lifetime membership. Delivery is by arrangement.
            </p>
            <div className="card-actions">
              <a className="button small" href="/#apply">
                Apply to join
              </a>
              <a className="secondary" href="/#meals">
                Sample menu
              </a>
            </div>
          </article>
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
