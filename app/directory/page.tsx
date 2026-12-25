import type { Metadata } from "next";
import { DirectorySubmitForm } from "@/components/directory-submit-form";
import { DirectoryBrowser } from "./directory-browser";

export const metadata: Metadata = {
  title: "Resource Directory | Boston Keto Community",
  description:
    "Informational resource directory of public keto and metabolic therapy clinicians, coaches, and community resources in Greater Boston and online. Listings are not endorsements or medical advice.",
  alternates: { canonical: "/directory" },
};

export default function DirectoryPage() {
  return (
    <main>
      <section className="page-hero">
        <p className="eyebrow">Providers, coaches, and community resources</p>
        <h1>Resource Directory</h1>
        <p className="intro">
          A short list of verified public clinicians, coaches, and community resources for people exploring keto and metabolic therapies in Greater Boston and online.
        </p>
      </section>
      <section className="section">
        <p className="disclaimer">
          These listings are informational resources only. They are not endorsements, referrals, or medical advice. Confirm services, eligibility, and current details directly with each organization.
        </p>
        <DirectoryBrowser />
      </section>
      <section className="section submit-block" id="suggest-listing">
        <div>
          <h2>Suggest a listing</h2>
          <p>Community suggestions are saved as pending review and are not published automatically.</p>
        </div>
        <div className="form-card">
          <DirectorySubmitForm kind="provider" />
        </div>
      </section>
    </main>
  );
}
