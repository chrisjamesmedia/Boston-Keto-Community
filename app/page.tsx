import { HeroEmailSignup } from "@/components/hero-email-signup";
import { JoinCommunityForm } from "@/components/join-community-form";
import { bookList, clinicianListings } from "@/lib/directory";
import { upcomingPreviewEvents } from "@/lib/events";
import { mealPartners } from "@/lib/meals";

export default function Home() {
  const events = upcomingPreviewEvents(3);

  return (
    <main>
      <section className="hero">
        <div className="hero-inner hero-split">
          <div className="hero-copy">
            <h1>A local hub for keto and metabolic therapies</h1>
            <p className="intro">
              Boston Keto Community connects people practicing ketogenic diets and metabolic therapies in Greater Boston and online with meal partners, events, clinicians, and coaching.
            </p>
            <HeroEmailSignup />
          </div>
          <figure className="hero-photo">
            <img
              src="/images/boston-common-fall.jpg"
              alt="Boston Common in autumn with golden trees and fallen leaves"
              width={1600}
              height={1200}
            />
            <figcaption>Boston Common in autumn</figcaption>
          </figure>
        </div>
      </section>

      <section className="join-section" id="join">
        <div className="join-inner">
          <div className="join-copy">
            <h2>Join Boston Keto Community</h2>
            <p className="join-lead">
              A grassroots Greater Boston hub for people practicing ketogenic diets and metabolic therapies, inspired by Metabolic Collective. Sign up for the newsletter and our local member list.
            </p>
            <h3 className="join-benefits-title">What you get when you join</h3>
            <ul className="join-benefits">
              <li>
                <strong>Monthly Boston Keto note</strong>
                <span>Curated local and online events, new vetted meal partners, and clinician and book updates.</span>
              </li>
              <li>
                <strong>Private Greater Boston WhatsApp group (coming soon)</strong>
                <span>Once we reach a critical mass of Greater Boston members, we’ll launch a private WhatsApp group where you can swap local meal tips, restaurant finds, butcher and chef recommendations, and day-to-day support.</span>
              </li>
              <li>
                <strong>Luma invites to local meetups &amp; dinners (coming soon)</strong>
                <span>We’ll launch a Luma meetup calendar at the same time and invite members to casual Greater Boston keto dinners, coffee walks, and area gatherings.</span>
              </li>
            </ul>
          </div>
          <JoinCommunityForm />
        </div>
      </section>

      <section className="section how" id="why-boston">
        <h2>Why Boston? Metabolic psychiatry and ketogenic therapy</h2>
        <div>
          <p>
            The ketogenic diet was developed more than a century ago as a neurological treatment for epilepsy. Today, therapeutic ketogenic diets and other metabolic therapies are reshaping how clinicians and patients think about brain energy, migraines, mood stability, and chronic neurological and psychiatric conditions.
          </p>
          <p>
            Greater Boston became a hub for metabolic psychiatry through research and clinical work at Harvard Medical School and McLean Hospital exploring the connections between metabolism and mental health. Dr. Christopher Palmer, a Harvard psychiatrist, brought these ideas to a wider audience in his book <em>Brain Energy</em> and founded <a className="inline-link" href="https://mh2.health/" target="_blank" rel="noreferrer">MH²</a>, a metabolic health clinic in Wellesley. In nearby Arlington, <a className="inline-link" href="https://accordmh.com/" target="_blank" rel="noreferrer">Accord</a> offers a residential metabolic psychiatry program.
          </p>
          <p>
            Research and clinics have helped this work grow, and practicing a ketogenic lifestyle day to day also takes good food, trusted local suppliers and chefs, and neighbors who understand. Boston Keto Community brings these resources together and helps people find others nearby who are on a similar path.
          </p>
        </div>
      </section>

      <section className="coaching-spotlight">
        <div className="coaching-spotlight-inner">
          <div>
            <h2>Keto and Metabolic Health Coaching</h2>
            <p>
              Keto and Metabolic Health Coaching for Chronic Illness and High Performance. Mood stability, focus, concentration, clarity, and consistent energy.
            </p>
          </div>
          <a className="button" href="/coaching">
            Explore coaching with Chris
          </a>
        </div>
      </section>

      <section className="section preview" id="meals">
        <div className="preview-head">
          <h2>Meal Partners</h2>
          <a className="secondary" href="/meals">
            See meal partners
          </a>
        </div>
        <div className="home-custom-meals">
          <div>
            <h3>Custom Keto Meal Service</h3>
            <p>We coordinate a keto nutritionist and a personal chef or meal-prep cook around your goals and dietary needs, wherever you live.</p>
          </div>
          <a className="button" href="/meals#custom-meals">Explore custom meals</a>
        </div>
        <div className="card-list compact">
          {mealPartners.map((partner) => (
            <article className="info-card" key={partner.id}>
              <h3>{partner.name}</h3>
              <div className="card-meta">
                <span className="pill">{partner.category}</span>
                <span className="pill">{partner.location}</span>
              </div>
              <p>{partner.summary}</p>
              <a className="secondary" href={partner.href} target="_blank" rel="noreferrer">
                {partner.hrefLabel}
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="section preview">
        <div className="preview-head">
          <h2>Upcoming events</h2>
          <a className="secondary" href="/events">
            Full calendar
          </a>
        </div>
        <div className="card-list compact">
          {events.map((event) => (
            <article className="info-card" key={event.id}>
              <h3>{event.title}</h3>
              <div className="card-meta">
                <span className="pill">{event.host}</span>
                <span className="pill">{event.format === "Hybrid" ? "In-person / Online" : event.format}</span>
              </div>
              <p className="when">{event.whenLabel}</p>
              <a className="secondary" href={event.href} {...(event.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
                {event.hrefLabel}
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="section preview">
        <div className="preview-head">
          <h2>Clinician Directory &amp; Book List</h2>
          <a className="secondary" href="/directory">
            Open the clinician directory
          </a>
        </div>
        <div className="card-list compact">
          {clinicianListings.map((listing) => (
            <article className="info-card" key={listing.id}>
              <h3>{listing.name}</h3>
              <div className="card-meta">
                <span className="pill">{listing.location}</span>
              </div>
              <p>{listing.focus}</p>
              <a className="secondary" href={listing.href} target="_blank" rel="noreferrer">
                {listing.hrefLabel}
              </a>
            </article>
          ))}
        </div>
        <div className="book-preview">
          <h3>Book List</h3>
          <ul className="book-preview-list">
            {bookList.map((book) => (
              <li key={book.id}>
                <a href={"/directory#books"}>{book.title}</a>
                <span>{book.author}</span>
              </li>
            ))}
          </ul>
          <a className="secondary" href="/directory#books">
            Browse the book list
          </a>
        </div>
      </section>

      <section className="section founder" id="about">
        <h2>About Chris James</h2>
        <div>
          <p>
            I suffered from multiple brain and nervous system disorders, including chronic severe migraines, MCAS, attention deficit, episodic depression, and CPTSD. A therapeutic ketogenic diet and other metabolic therapies were critical to my recovery. They helped me rebuild mood stability, focus, clarity, and consistent energy.
          </p>
          <p>
            I wanted others to have access to similar support, so I started Boston Keto Community to help people in Greater Boston and online find good food, gatherings, clinicians, and practical help with ketogenic and metabolic therapies.
          </p>
          <p className="signature">
            Chris James
            <br />
            <a href="https://chrisjames.co">chrisjames.co</a>
          </p>
          <img
            className="section-photo"
            src="/images/boston-neighborhood.svg"
            alt="Classic Boston brick brownstone neighborhood street in autumn light"
            width={1200}
            height={675}
          />
        </div>
      </section>
    </main>
  );
}
