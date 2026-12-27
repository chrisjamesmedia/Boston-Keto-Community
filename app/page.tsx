import { ApplyForm } from "@/components/apply-form";
import { ContactForm } from "@/components/contact-form";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { upcomingPreviewEvents } from "@/lib/events";

export default function Home() {
  const events = upcomingPreviewEvents(3);

  return (
    <main>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <h1>A local hub for keto and metabolic therapies</h1>
            <p className="intro">
              Greater Boston and online resources for ketogenic diets and metabolic therapies — local meals, upcoming events, community dinners, and a public resource directory.
            </p>
            <NewsletterSignup />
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
      </section>

      <section className="section founder" id="about">
        <h2>About Chris James</h2>
        <div>
          <p>
            I started Boston Keto Community after experiencing how much a ketogenic diet helped my own migraines, energy, focus, and mental health. Eating this way has made a meaningful difference in my day-to-day life, but shopping, cooking, and finding reliable local options takes real effort—and it’s much easier when you’re not doing it alone.
          </p>
          <p>
            This site is a simple Greater Boston hub to share what’s actually useful: local keto meals and dining, upcoming events, a public resource directory, and small-group community dinners with neighbors on a similar path.
          </p>
          <p className="signature">
            Chris James
            <br />
            <a href="https://chrisjames.co">chrisjames.co</a>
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

      <section id="dinners" className="apply">
        <div className="apply-copy">
          <h2>Community dinners</h2>
          <p>
            Interested in small-group keto dinners and casual local meetups around Greater Boston? Share your name and neighborhood, and we’ll reach out when we put a dinner together.
          </p>
        </div>
        <div className="form-card">
          <ApplyForm />
        </div>
      </section>

      <section id="contact" className="contact section">
        <div>
          <h2>Contact Chris</h2>
          <p>Have a question about meals, events, the resource directory, or a potential collaboration? Get in touch.</p>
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
