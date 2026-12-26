"use client";

import { useMemo, useState } from "react";
import { directoryCategories, directoryListings, type DirectoryCategory } from "@/lib/directory";

export function DirectoryBrowser() {
  const [category, setCategory] = useState<DirectoryCategory | "All">("All");
  const listings = useMemo(
    () => directoryListings.filter((listing) => category === "All" || listing.category === category),
    [category],
  );

  return (
    <>
      <div className="filters" role="group" aria-label="Filter resource directory">
        <label>
          Category
          <select value={category} onChange={(e) => setCategory(e.target.value as DirectoryCategory | "All")}>
            <option>All</option>
            {directoryCategories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
      </div>
      {listings.length === 0 ? (
        <p className="empty-state">No listings in this category yet. Suggest one below.</p>
      ) : (
        <div className="card-list">
          {listings.map((listing) => (
            <article className="info-card" key={listing.id}>
              <div className="card-meta">
                <span className="pill">{listing.category}</span>
                <span className="pill">{listing.location}</span>
              </div>
              <h2>{listing.name}</h2>
              <p className="when">{listing.role}</p>
              <p>{listing.focus}</p>
              <a
                className="secondary"
                href={listing.href}
                {...(listing.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
              >
                {listing.hrefLabel}
              </a>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
