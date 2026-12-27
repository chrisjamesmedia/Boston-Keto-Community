import { ApplyForm } from "@/components/apply-form";
import { ContactForm } from "@/components/contact-form";
import { HeroEmailSignup } from "@/components/hero-email-signup";
import { directoryListings } from "@/lib/directory";
import { upcomingPreviewEvents } from "@/lib/events";

export default function Home() {
  const events = upcomingPreviewEvents(3);
  const listings = directoryListings.slice(0, 3);

  return (
    <main>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <h1>A local hub for keto and metabolic therapies</h1>
            <p className="intro">
              Boston Keto Community is the front door for people practicing ketogenic diets and metabolic therapies in Greater Boston and online. Find meals, events, a resource directory, and coaching.
            </p>
            <HeroEmailSignup />
            <div className="hero-actions">
              <a className="secondary" href="/meals">
                Find meals and dining
              </a>
              <a className="secondary" href="/coaching">
                Work 1:1 with Chris
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="boston-banner">
        <img
          src="/images/boston-common-fall.jpg"
          alt="Boston Common in autumn with golden trees and fallen leaves"
          width={1600}
          height={1200}
        />
        <p className="photo-credit">Boston Common in autumn</p>
      </section>

      <section className="section pillars">
        <h2>Three ways in</h2>
        <div className="pillar-grid">
          <article>
            <h3>Meals</h3>
            <p>Find ketogenic meals, butchers, bakeries, and dining-out options around Boston, plus Dad’s Keto Kitchen in Worcester.</p>
            <a className="secondary" href="/meals">
              See meal options
            </a>
          </article>
          <article>
            <h3>Events</h3>
            <p>A curated calendar of Boston and online keto and metabolic therapy gatherings, with links to each host’s public page.</p>
            <a className="secondary" href="/events">
              Browse the calendar
            </a>
          </article>
          <article>
            <h3>Resource Directory</h3>
            <p>Public clinicians, dietitians, coaches, meal providers, and community resources around Greater Boston and online.</p>
            <a className="secondary" href="/directory">
              Open the resource directory
            </a>
          </article>
        </div>
      </section>

      <section className="section how" id="coaching">
        <h2>1:1 coaching with Chris</h2>
        <div>
          <p>
            Chris James offers 1:1 ketogenic and metabolic therapy coaching for Greater Boston and online, covering practical day-to-day implementation, meal planning, habit building, and accountability.
          </p>
          <p>
            <a className="secondary" href="/coaching">
              Request a coaching intro call
            </a>
          </p>
        </div>
      </section>

      <section className="section how" id="meals">
        <h2>Meals from partners</h2>
        <div>
          <p>
            Get ketogenic meals from local partners, or use the Greater Boston guide for meal prep, bakeries, butchers, and dining out. Dad’s Keto Kitchen still offers pickup and delivery in Central Massachusetts.
          </p>
          <p>
            <a className="secondary" href="/meals">
              See meal partners
            </a>
          </p>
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
          <h2>Resource Directory</h2>
          <a className="secondary" href="/directory">
            View all listings
          </a>
        </div>
        <div className="card-list compact">
          {listings.map((listing) => (
            <article className="info-card" key={listing.id}>
              <h3>{listing.name}</h3>
              <div className="card-meta">
                <span className="pill">{listing.category}</span>
              </div>
              <p>{listing.location}</p>
              <p>{listing.focus}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section founder" id="about">
        <h2>About Chris James</h2>
        <div>
          <p>
            After my own experience exploring metabolic therapy, I wanted to find a way to make the day-to-day work of ketogenic eating easier and more enjoyable. Cooking, shopping and planning can take a lot of energy, especially when life gets busy.
          </p>
          <p>
            Boston Keto Community is my experiment in sharing resources and connecting with people who are on a similar path. I would love for us to build something together that is sustainable and enjoyable.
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

      <section id="apply" className="apply">
        <div className="apply-copy">
          <h2>Community dinners &amp; apply to join</h2>
          <p>
            Boston Keto Community is a warm, grassroots place to connect with neighbors practicing or exploring ketogenic diets and metabolic therapies. Get invitations to optional community dinners to share recipes, ideas, and experiences.
          </p>
          <p>
            Looking further ahead, we hope to host more regular community dinners and, over time, a shared community house where people can cook, eat, and gather. Tell us a little about yourself and how you would like to take part — dinners, events, peer support, meals, or volunteering — and we will follow up as the community takes shape.
          </p>
          <p>
            <a className="secondary" href="/coaching">
              See 1:1 coaching with Chris
            </a>
          </p>
          <img
            className="apply-photo"
            src="/images/community-dinner.svg"
            alt="Warm community dinner table set with whole-food ketogenic dishes"
            width={1200}
            height={675}
          />
        </div>
        <div className="form-card">
          <ApplyForm />
        </div>
      </section>

      <section id="contact" className="contact section">
        <div>
          <h2>Contact Chris</h2>
          <p>Have a question about meals, coaching, events, the resource directory, or a potential collaboration? Get in touch.</p>
          <a className="profile-link" href="https://chrisjames.co">
            Visit Chris James’s website
          </a>
        </div>
        <div className="contact-card">
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
