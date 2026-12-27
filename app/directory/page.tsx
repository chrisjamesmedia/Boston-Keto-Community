import type { Metadata } from "next";
import { DirectorySubmitForm } from "@/components/directory-submit-form";
import { DirectoryBrowser } from "./directory-browser";

export const metadata: Metadata = {
  title: "Resource Directory | Boston Keto Community",
  description:
    "Resource directory of public keto and metabolic therapy clinicians, dietitians, coaches, meal providers, and community resources in Greater Boston and online.",
  alternates: { canonical: "/directory" },
};

export default function DirectoryPage() {
  return (
    <main>
      <section className="page-hero">
        <h1>Resource Directory</h1>
        <p className="intro">
          A short list of verified public clinicians, dietitians, coaches, meal providers, and community resources for people exploring keto and metabolic therapies in Greater Boston and online.
        </p>
      </section>
      <section className="section">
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
