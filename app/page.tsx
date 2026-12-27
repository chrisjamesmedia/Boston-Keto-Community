import { ApplyForm } from "@/components/apply-form";
import { ContactForm } from "@/components/contact-form";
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
            <div className="hero-actions">
              <a className="button" href="/#email-list">
                Join the email list
              </a>
              <a className="secondary" href="/meals">
                Find meals and dining
              </a>
              <a className="secondary" href="/coaching">
                Work 1:1 with Chris
              </a>
            </div>
          </div>
          <aside className="weekly">
            <dl>
              <div>
                <dt>Email list</dt>
                <dd>Events, meals &amp; resources</dd>
              </div>
              <div>
                <dt>Providers</dt>
                <dd>Resource Directory</dd>
              </div>
              <div>
                <dt>Coaching</dt>
                <dd>Non-clinical support</dd>
              </div>
              <div>
                <dt>Events</dt>
                <dd>Boston and online</dd>
              </div>
              <div>
                <dt>Meals</dt>
                <dd>Local and regional partners</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      <section className="boston-banner">
        <img
          src="/images/boston-common-fall.jpg"
          alt="Boston Common in autumn with golden trees and fallen leaves"
          width={1600}
          height={1200}
        />
        <p className="photo-credit">
          Boston Common in autumn. Photo:{" "}
          <a href="https://commons.wikimedia.org/wiki/File:Boston_Common_in_the_fall_04.jpg" target="_blank" rel="noreferrer">
            Dariusz Jemielniak / Wikimedia Commons (CC BY-SA 4.0)
          </a>
        </p>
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
            <p>Public clinicians, dietitians, coaches, meal providers, and community resources. Listings are informational and are not endorsements or medical advice.</p>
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
            Chris James offers non-clinical ketogenic and metabolic therapy coaching for Greater Boston and online. Coaching covers practical day-to-day implementation, meal planning, habit building, and accountability, and pairs alongside your own clinician.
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

      <section className="community" id="community">
        <div className="community-inner">
          <h2>Community dinners &amp; coaching</h2>
          <div>
            <p>
              Get invitations to optional community dinners with other people practicing ketogenic diets and metabolic therapies. Share recipes, ideas and experiences, and get to know your neighbors.
            </p>
            <p>Chris also offers 1:1 non-clinical coaching for people who want extra day-to-day support. <a className="secondary" href="/coaching">See coaching with Chris</a>.</p>
            <p>
              Looking further ahead, we hope to host more regular community dinners and, over time, a shared community house where people can cook, eat, and gather. Those ideas are still a vision, not a current program.
            </p>
          </div>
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
        </div>
      </section>

      <section id="apply" className="apply">
        <div className="apply-copy">
          <h2>Apply to join</h2>
          <p>Boston Keto Community is a warm, grassroots place to connect with people practicing or exploring keto and metabolic therapies.</p>
          <p>Tell us a little about yourself and how you would like to take part — events, peer support, meals, volunteering, or the longer-term community house vision. We will follow up as the community takes shape.</p>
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
