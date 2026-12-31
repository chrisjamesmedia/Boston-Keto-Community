import type { Metadata } from "next";
import { bookList, clinicianListings, communityListings, type DirectoryListing } from "@/lib/directory";

export const metadata: Metadata = {
  title: "Clinician Directory | Boston Keto Community",
  description:
    "Clinician directory for keto and metabolic therapies in Greater Boston and online, plus community organizations and a starter book list.",
  alternates: { canonical: "/directory" },
};

function ListingCard({ listing }: { listing: DirectoryListing }) {
  return (
    <article className="info-card">
      <h3>{listing.name}</h3>
      <div className="card-meta">
        <span className="pill">{listing.location}</span>
      </div>
      <p>{listing.focus}</p>
      <a className="secondary" href={listing.href} target="_blank" rel="noreferrer">
        {listing.hrefLabel}
      </a>
    </article>
  );
}

export default function DirectoryPage() {
  return (
    <main>
      <section className="page-hero">
        <h1>Clinician Directory</h1>
        <p className="intro">
          Boston-area and online clinicians working with ketogenic and metabolic therapies, plus community organizations and a starter book list.
        </p>
      </section>
      <section className="section">
        <h2>Clinicians</h2>
        <div className="card-list compact directory-cards">
          {clinicianListings.map((listing) => (
            <ListingCard listing={listing} key={listing.id} />
          ))}
        </div>
      </section>
      <section className="section">
        <h2>Community &amp; Education</h2>
        <div className="card-list directory-cards community-cards">
          {communityListings.map((listing) => (
            <ListingCard listing={listing} key={listing.id} />
          ))}
        </div>
      </section>
      <section className="section" id="books">
        <h2>Book List</h2>
        <div className="card-list compact directory-cards">
          {bookList.map((book) => (
            <article className="info-card" key={book.id}>
              <h3>{book.title}</h3>
              <p className="when">{book.author}</p>
              <p>{book.summary}</p>
              <a className="secondary" href={book.href} target="_blank" rel="noreferrer">
                Learn more
              </a>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
